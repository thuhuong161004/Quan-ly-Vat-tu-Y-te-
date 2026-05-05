'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { ArrowLeft, AlertTriangle, TrendingDown, Package } from 'lucide-react'
import Link from 'next/link'
import { mockSupplies, Supply } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const statusConfig = {
  normal: { label: 'Bình Thường', color: 'bg-green-100 text-green-800' },
  warning: { label: 'Cảnh Báo', color: 'bg-orange-100 text-orange-800' },
  expired: { label: 'Hết Hạn', color: 'bg-red-100 text-red-800' },
}

export default function SupplyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [viewHistory, setViewHistory] = useState(false)
  const router = useRouter()

  const supply = mockSupplies.find((s) => s.id === id)

  if (!supply) {
    return (
      <NewAppLayout>
        <div className="space-y-6">
          <Link href="/supplies">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Quay Lại
            </Button>
          </Link>

          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-red-600">
                <AlertTriangle className="w-5 h-5" />
                <p>Không tìm thấy vật tư với ID: {id}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </NewAppLayout>
    )
  }

  const stockPercentage = (supply.quantity / supply.minQuantity) * 100
  const daysUntilExpiry = Math.ceil(
    (new Date(supply.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <NewAppLayout>
      <div className="space-y-6">
        <BreadcrumbNav 
          items={[
            { label: 'Vật Tư & Kho', href: '/supplies' },
            { label: supply.name }
          ]} 
        />

        <div className="flex items-center justify-between">
          <Link href="/supplies">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Quay Lại
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button variant="outline">Nhập Kho</Button>
            <Button variant="outline">Xuất Kho</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Main Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Package className="w-6 h-6" />
                  {supply.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">MÃ SKU</p>
                  <p className="font-medium text-lg">{supply.sku}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">DANH MỤC</p>
                  <p className="font-medium">{supply.category}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">ĐƠN VỊ TÍNH</p>
                  <p className="font-medium">{supply.unit}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">TÌNH TRẠNG</p>
                  <Badge className={cn(statusConfig[supply.status].color, 'font-medium')}>
                    {statusConfig[supply.status].label}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Inventory Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Tình Trạng Kho</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Số Lượng Hiện Tại</span>
                    <span className="text-lg font-bold text-blue-600">{supply.quantity}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {stockPercentage.toFixed(0)}% so với mức tối thiểu ({supply.minQuantity})
                  </p>
                </div>

                {supply.quantity < supply.minQuantity && (
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <p className="text-sm text-orange-800 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Số lượng dưới mức cảnh báo!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Giá</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Giá / {supply.unit}</p>
                  <p className="text-xl font-bold text-green-600">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(supply.unitPrice)}
                  </p>
                </div>
                <div className="pt-3 border-t">
                  <p className="text-xs text-muted-foreground">Tổng Giá Trị Kho</p>
                  <p className="text-lg font-bold">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(supply.unitPrice * supply.quantity)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Expiry Info */}
            <Card className={supply.status === 'expired' ? 'border-red-200 bg-red-50' : supply.status === 'warning' ? 'border-orange-200 bg-orange-50' : ''}>
              <CardHeader>
                <CardTitle>Thông Tin Hết Hạn</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">NGÀY HẾT HẠN</p>
                    <p className="font-medium text-lg">{supply.expiryDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">THỜI GIAN CÒN LẠI</p>
                    <p className={cn(
                      'font-medium text-lg',
                      daysUntilExpiry < 0 ? 'text-red-600' : daysUntilExpiry < 30 ? 'text-orange-600' : 'text-green-600'
                    )}>
                      {daysUntilExpiry < 0 ? `Hết hạn ${Math.abs(daysUntilExpiry)} ngày` : `${daysUntilExpiry} ngày`}
                    </p>
                  </div>
                </div>

                {supply.status === 'expired' && (
                  <div className="p-3 bg-red-100 border border-red-300 rounded-lg mt-4">
                    <p className="text-sm text-red-800 font-medium">
                      Vật tư này đã hết hạn sử dụng. Vui lòng loại bỏ khỏi kho.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Storage Location */}
            <Card>
              <CardHeader>
                <CardTitle>Vị Trí Lưu Kho</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="text-muted-foreground">Vị Trí: </span>
                    <span className="font-medium">{supply.location}</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Stock History */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle>Lịch Sử Cập Nhật Kho</CardTitle>
                <Button 
                  size="sm"
                  variant="ghost"
                  onClick={() => setViewHistory(!viewHistory)}
                >
                  {viewHistory ? 'Ẩn' : 'Xem'}
                </Button>
              </CardHeader>
              {viewHistory && (
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between pb-3 border-b">
                      <span className="text-sm">2024-12-10 - Nhập kho</span>
                      <span className="text-green-600 font-semibold">+50</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b">
                      <span className="text-sm">2024-12-08 - Xuất kho</span>
                      <span className="text-red-600 font-semibold">-30</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b">
                      <span className="text-sm">2024-12-05 - Nhập kho</span>
                      <span className="text-green-600 font-semibold">+100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">2024-12-01 - Xuất kho</span>
                      <span className="text-red-600 font-semibold">-20</span>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>
        </div>
      </div>
    </NewAppLayout>
  )
}
