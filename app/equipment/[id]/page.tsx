'use client'

import { useState, useMemo, use } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { EquipmentDetailCard } from '@/components/equipment-detail-card'
import { UpdateEquipmentDetailsDialog } from '@/components/dialogs/update-equipment-details-dialog'
import { ArrowLeft, Edit2, Trash2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { mockEquipment, Equipment } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

// Equipment status and condition configuration

const statusConfig = {
  active: { label: 'Hoạt Động', color: 'bg-green-100 text-green-800' },
  maintenance: { label: 'Đang Bảo Trì', color: 'bg-orange-100 text-orange-800' },
  broken: { label: 'Hư Hỏng', color: 'bg-red-100 text-red-800' },
  retired: { label: 'Ngừng Sử Dụng', color: 'bg-gray-100 text-gray-800' },
}

const conditionConfig = {
  excellent: { label: 'Xuất Sắc', color: 'bg-green-100 text-green-800' },
  good: { label: 'Tốt', color: 'bg-blue-100 text-blue-800' },
  fair: { label: 'Trung Bình', color: 'bg-yellow-100 text-yellow-800' },
  poor: { label: 'Kém', color: 'bg-red-100 text-red-800' },
}

// Component properly handles async params using React.use()

export default function EquipmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false)
  const router = useRouter()

  // Find equipment by ID
  const equipment: Equipment | undefined = useMemo(
    () => mockEquipment.find((eq) => eq.id === id),
    [id]
  )

  if (!equipment) {
    return (
      <NewAppLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/equipment">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Quay Lại
              </Button>
            </Link>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle className="w-5 h-5" />
                <p>Không tìm thấy thiết bị với ID: {id}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </NewAppLayout>
    )
  }

  return (
    <>
      <UpdateEquipmentDetailsDialog 
        open={updateDialogOpen}
        onOpenChange={setUpdateDialogOpen}
      />
      <NewAppLayout>
        <div className="space-y-6">
          {/* Breadcrumb */}
          <BreadcrumbNav 
            items={[
              { label: 'Thiết Bị', href: '/equipment' },
              { label: equipment.name }
            ]} 
          />

          {/* Header with Back Button */}
          <div className="flex items-center justify-between">
            <Link href="/equipment">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Quay Lại
              </Button>
            </Link>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={() => setUpdateDialogOpen(true)}
              >
                <Edit2 className="w-4 h-4" />
                Cập Nhật Chi Tiết
              </Button>
              <Button variant="destructive" className="gap-2" disabled>
                <Trash2 className="w-4 h-4" />
                Xóa
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Equipment Details */}
            <div className="lg:col-span-1 space-y-6">
              {/* Basic Info Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">{equipment.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">MÃ THIẾT BỊ</p>
                    <p className="font-medium text-lg">{equipment.code}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">SỐ SÊ-RI</p>
                    <p className="font-medium">{equipment.serialNumber}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">DANH MỤC</p>
                    <p className="font-medium">{equipment.category}</p>
                  </div>
                  <div className="pt-4 border-t space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Trạng Thái:</span>
                      <Badge className={cn(statusConfig[equipment.status].color, 'font-medium')}>
                        {statusConfig[equipment.status].label}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Tình Trạng:</span>
                      <Badge className={cn(conditionConfig[equipment.condition].color, 'font-medium')}>
                        {conditionConfig[equipment.condition].label}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Vị Trí:</span>
                      <span className="font-medium">{equipment.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cost Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Giá Trị Tài Sản</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-600">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(equipment.cost)}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Additional Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Specifications */}
              <Card>
                <CardHeader>
                  <CardTitle>Thông Số Kỹ Thuật</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">NHÀ SẢN XUẤT</p>
                      <p className="font-medium">{equipment.manufacturer}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">MẪU MÃ</p>
                      <p className="font-medium">{equipment.model}</p>
                    </div>
                    {Object.entries(equipment.specifications).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-xs text-muted-foreground mb-1 uppercase">{key}</p>
                        <p className="font-medium">{value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Warranty & Purchase Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Thông Tin Mua & Bảo Hành</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-sm text-muted-foreground">Ngày Mua</span>
                    <span className="font-medium">{equipment.purchaseDate}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-sm text-muted-foreground">Hạn Bảo Hành</span>
                    <Badge variant="default">{equipment.warrantyExpiry}</Badge>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b">
                    <span className="text-sm text-muted-foreground">Chủ Sở Hữu</span>
                    <span className="font-medium">{equipment.owner}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Bảo Trì Cuối</span>
                    <span className="font-medium">{equipment.lastMaintenance}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Maintenance History */}
          <Card>
            <CardHeader>
              <CardTitle>Lịch Sử Bảo Trì ({equipment.maintenanceHistory.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {equipment.maintenanceHistory.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ngày</TableHead>
                        <TableHead>Loại Bảo Trì</TableHead>
                        <TableHead>Kỹ Thuật Viên</TableHead>
                        <TableHead>Mô Tả</TableHead>
                        <TableHead>Chi Phí</TableHead>
                        <TableHead>Trạng Thái</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {equipment.maintenanceHistory.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell className="font-medium">{record.date}</TableCell>
                          <TableCell className="capitalize">
                            {record.type === 'preventive' ? 'Phòng Ngừa' : 'Sửa Chữa'}
                          </TableCell>
                          <TableCell>{record.technician}</TableCell>
                          <TableCell className="text-sm text-muted-foreground max-w-xs">
                            {record.description}
                          </TableCell>
                          <TableCell className="font-medium">
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(record.cost)}
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="secondary" 
                              className={record.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                            >
                              {record.status === 'completed' ? 'Hoàn Thành' : 'Chờ Xử Lý'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Chưa có lịch sử bảo trì
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </NewAppLayout>
    </>
  )
}
