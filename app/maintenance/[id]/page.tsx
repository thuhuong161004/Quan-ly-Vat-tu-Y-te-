'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { ArrowLeft, CheckCircle, AlertCircle, Calendar } from 'lucide-react'
import Link from 'next/link'
import { mockMaintenancePlans, MaintenancePlan } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const statusConfig = {
  completed: { label: 'Hoàn Thành', color: 'bg-green-100 text-green-800' },
  scheduled: { label: 'Đã Lên Lịch', color: 'bg-blue-100 text-blue-800' },
  'in-progress': { label: 'Đang Thực Hiện', color: 'bg-purple-100 text-purple-800' },
  overdue: { label: 'Quá Hạn', color: 'bg-red-100 text-red-800' },
}

const priorityConfig = {
  low: { label: 'Thấp', color: 'bg-green-100 text-green-800' },
  medium: { label: 'Trung Bình', color: 'bg-orange-100 text-orange-800' },
  high: { label: 'Cao', color: 'bg-red-100 text-red-800' },
}

const typeConfig = {
  preventive: { label: 'Bảo Trì Định Kỳ', icon: '🔧' },
  corrective: { label: 'Sửa Chữa Khẩn Cấp', icon: '⚠️' },
}

export default function MaintenanceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [updateStatusOpen, setUpdateStatusOpen] = useState(false)
  const [updateNotes, setUpdateNotes] = useState('')
  const router = useRouter()

  const maintenance = mockMaintenancePlans.find((m) => m.id === id)

  if (!maintenance) {
    return (
      <NewAppLayout>
        <div className="space-y-6">
          <Link href="/maintenance">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Quay Lại
            </Button>
          </Link>

          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle className="w-5 h-5" />
                <p>Không tìm thấy kế hoạch bảo trì với ID: {id}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </NewAppLayout>
    )
  }

  const handleUpdateStatus = () => {
    if (updateStatusOpen && maintenance.status !== 'completed') {
      console.log('[v0] Updating maintenance status:', {
        id: maintenance.id,
        status: 'completed',
        actualCost: maintenance.actualCost,
        notes: updateNotes,
      })
      setUpdateStatusOpen(false)
      setUpdateNotes('')
    }
  }

  return (
    <NewAppLayout>
      <div className="space-y-6">
        <BreadcrumbNav 
          items={[
            { label: 'Bảo Trì', href: '/maintenance' },
            { label: maintenance.equipmentName }
          ]} 
        />

        <div className="flex items-center justify-between">
          <Link href="/maintenance">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Quay Lại
            </Button>
          </Link>
          <div className="flex gap-2">
            {maintenance.status !== 'completed' && (
              <Button 
                onClick={() => setUpdateStatusOpen(!updateStatusOpen)}
                className="gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Cập Nhật Trạng Thái
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{maintenance.equipmentName}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">LOẠI BẢO TRÌ</p>
                  <p className="font-medium">
                    {typeConfig[maintenance.maintenanceType].label}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">TRẠNG THÁI</p>
                  <Badge className={cn(statusConfig[maintenance.status].color, 'font-medium')}>
                    {statusConfig[maintenance.status].label}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">MỨC ĐỘ ƯU TIÊN</p>
                  <Badge className={cn(priorityConfig[maintenance.priority].color, 'font-medium')}>
                    {priorityConfig[maintenance.priority].label}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">KỸ THUẬT VIÊN</p>
                  <p className="font-medium">{maintenance.technician}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Chi Phí Dự Tính</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-blue-600">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(maintenance.estimatedCost)}
                </p>
                {maintenance.actualCost && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-xs text-muted-foreground">Chi Phí Thực Tế</p>
                    <p className="font-semibold text-green-600">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(maintenance.actualCost)}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Lịch Trình Bảo Trì</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                      <div className="w-1 h-16 bg-blue-200"></div>
                    </div>
                    <div>
                      <p className="font-semibold">Lên Lịch</p>
                      <p className="text-sm text-muted-foreground">{maintenance.scheduledDate}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={cn(
                        'w-4 h-4 rounded-full',
                        maintenance.status === 'in-progress' || maintenance.status === 'completed' 
                          ? 'bg-purple-500' 
                          : 'bg-gray-300'
                      )}></div>
                      {maintenance.status === 'completed' && (
                        <div className="w-1 h-16 bg-green-200"></div>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold">
                        {maintenance.status === 'in-progress' ? 'Đang Thực Hiện' : 'Chưa Bắt Đầu'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {maintenance.status === 'in-progress' ? 'Kỹ thuật viên đang bảo trì' : 'Chờ kỹ thuật viên bắt đầu'}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={cn(
                        'w-4 h-4 rounded-full',
                        maintenance.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                      )}></div>
                    </div>
                    <div>
                      <p className="font-semibold">Hoàn Thành</p>
                      <p className="text-sm text-muted-foreground">
                        {maintenance.completedDate || 'Chưa hoàn thành'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <Card>
              <CardHeader>
                <CardTitle>Thông Tin Chi Tiết</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">NGÀY LÊN LỊCH</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <p className="font-medium">{maintenance.scheduledDate}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">KỸ THUẬT VIÊN</p>
                    <p className="font-medium">{maintenance.technician}</p>
                  </div>
                </div>

                {maintenance.notes && (
                  <div className="pt-4 border-t">
                    <p className="text-xs text-muted-foreground mb-2">GHI CHÚ</p>
                    <p className="text-sm bg-gray-50 p-3 rounded">{maintenance.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Update Status Form */}
            {updateStatusOpen && maintenance.status !== 'completed' && (
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle>Cập Nhật Trạng Thái Bảo Trì</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Ghi Chú Bảo Trì</label>
                    <textarea
                      value={updateNotes}
                      onChange={(e) => setUpdateNotes(e.target.value)}
                      placeholder="Mô tả chi tiết công việc bảo trì đã thực hiện..."
                      className="w-full mt-2 px-3 py-2 border border-input rounded-md text-sm resize-none"
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setUpdateStatusOpen(false)
                        setUpdateNotes('')
                      }}
                      className="flex-1"
                    >
                      Hủy
                    </Button>
                    <Button 
                      onClick={handleUpdateStatus}
                      className="flex-1"
                    >
                      Hoàn Thành Bảo Trì
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </NewAppLayout>
  )
}
