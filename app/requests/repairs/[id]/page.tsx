'use client'

import { useState, useMemo, use } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, AlertCircle, Check, Clock, AlertTriangle } from 'lucide-react'
import Link from 'next/link'
import { mockRepairRequests, RepairRequest } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const severityConfig = {
  low: { label: 'Thấp', color: 'bg-blue-100 text-blue-800', icon: AlertCircle },
  medium: { label: 'Trung Bình', color: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle },
  high: { label: 'Cao', color: 'bg-orange-100 text-orange-800', icon: AlertTriangle },
  critical: { label: 'Khẩn Cấp', color: 'bg-red-100 text-red-800', icon: AlertCircle },
}

const statusConfig = {
  pending: { label: 'Chờ Xử Lý', color: 'bg-yellow-100 text-yellow-800' },
  in_progress: { label: 'Đang Sửa Chữa', color: 'bg-blue-100 text-blue-800' },
  completed: { label: 'Hoàn Thành', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Hủy', color: 'bg-gray-100 text-gray-800' },
}

export default function RepairDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const [showUpdateDialog, setShowUpdateDialog] = useState(false)
  const [updateStatus, setUpdateStatus] = useState('in_progress')
  const [updateNotes, setUpdateNotes] = useState('')

  // Find repair request by ID
  const request: RepairRequest | undefined = useMemo(
    () => mockRepairRequests.find((r) => r.id === id),
    [id]
  )

  if (!request) {
    return (
      <NewAppLayout>
        <div className="space-y-6">
          <Link href="/requests/repairs">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Quay Lại
            </Button>
          </Link>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle className="w-5 h-5" />
                <p>Không tìm thấy yêu cầu với ID: {id}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </NewAppLayout>
    )
  }

  const SeverityIcon = severityConfig[request.severity].icon

  return (
    <NewAppLayout>
      <div className="space-y-6">
        <BreadcrumbNav 
          items={[
            { label: 'Yêu Cầu', href: '/requests' },
            { label: 'Sửa Chữa', href: '/requests/repairs' },
            { label: `#${request.id}` }
          ]} 
        />

        <div className="flex items-center justify-between">
          <Link href="/requests/repairs">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Quay Lại
            </Button>
          </Link>
          {request.status !== 'completed' && request.status !== 'cancelled' && (
            <Button 
              className="gap-2"
              onClick={() => setShowUpdateDialog(true)}
            >
              <Clock className="w-4 h-4" />
              Cập Nhật Trạng Thái
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Request Header */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Yêu Cầu #{request.id}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">THIẾT BỊ CẦN SỬA</p>
                  <p className="font-medium">{request.equipmentName}</p>
                  <p className="text-xs text-muted-foreground mt-1">ID: {request.equipmentId}</p>
                </div>
                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Trạng Thái:</span>
                    <Badge className={cn(statusConfig[request.status].color, 'font-medium')}>
                      {statusConfig[request.status].label}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Mức Độ:</span>
                    <Badge className={cn(severityConfig[request.severity].color, 'font-medium')}>
                      <SeverityIcon className="w-3 h-3 mr-1 inline" />
                      {severityConfig[request.severity].label}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Ngày Phát Hiện</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{request.reportedDate}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {new Date(request.reportedDate).toLocaleDateString('vi-VN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Requester Info */}
            <Card>
              <CardHeader>
                <CardTitle>Thông Tin Người Báo Cáo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-sm text-muted-foreground">Tên Người Báo Cáo</span>
                  <span className="font-medium">{request.requesterName}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-sm text-muted-foreground">Phòng Ban</span>
                  <span className="font-medium">{request.department}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">ID Báo Cáo</span>
                  <span className="font-mono text-sm font-medium">{request.requesterId}</span>
                </div>
              </CardContent>
            </Card>

            {/* Issue Description */}
            <Card>
              <CardHeader>
                <CardTitle>Mô Tả Sự Cố</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">MỨC ĐỘ NGHIÊM TRỌNG</p>
                  <Badge className={severityConfig[request.severity].color}>
                    {severityConfig[request.severity].label}
                  </Badge>
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  {request.description}
                </p>
              </CardContent>
            </Card>

            {/* Repair Status Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Tiến Độ Sửa Chữa</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mt-1.5"></div>
                      <div className="w-0.5 h-12 bg-gray-300 my-1"></div>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Báo Cáo Sự Cố</p>
                      <p className="text-xs text-muted-foreground">{request.reportedDate}</p>
                    </div>
                  </div>

                  {request.status === 'in_progress' && request.assignedTo && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-orange-500 mt-1.5"></div>
                        <div className="w-0.5 h-12 bg-gray-300 my-1"></div>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Đang Sửa Chữa</p>
                        <p className="text-xs text-muted-foreground">Giao cho: {request.assignedTo}</p>
                      </div>
                    </div>
                  )}

                  {request.status === 'completed' && request.completedDate && (
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-green-500 mt-1.5"></div>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Hoàn Thành</p>
                        <p className="text-xs text-muted-foreground">{request.completedDate}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Additional Notes */}
            {request.notes && (
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-blue-800">Ghi Chú Kỹ Thuật</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-900">{request.notes}</p>
                </CardContent>
              </Card>
            )}

            {request.status === 'completed' && request.assignedTo && (
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="text-green-800">Hoàn Thành Bởi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Kỹ Thuật Viên</span>
                    <span className="font-medium">{request.assignedTo}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Ngày Hoàn Thành</span>
                    <span className="font-medium">{request.completedDate}</span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Update Status Dialog */}
        {showUpdateDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Cập Nhật Trạng Thái Sửa Chữa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Trạng Thái Mới</label>
                  <select
                    value={updateStatus}
                    onChange={(e) => setUpdateStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md text-sm"
                  >
                    <option value="in_progress">Đang Sửa Chữa</option>
                    <option value="completed">Hoàn Thành</option>
                    <option value="cancelled">Hủy</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Ghi Chú (Tùy Chọn)</label>
                  <textarea
                    value={updateNotes}
                    onChange={(e) => setUpdateNotes(e.target.value)}
                    placeholder="Nhập ghi chú cập nhật..."
                    className="w-full px-3 py-2 border border-input rounded-md text-sm resize-none"
                    rows={3}
                  />
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setShowUpdateDialog(false)
                      setUpdateNotes('')
                    }}
                    className="flex-1"
                  >
                    Hủy
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => {
                      setShowUpdateDialog(false)
                      setUpdateNotes('')
                      // Handle status update
                    }}
                  >
                    Cập Nhật
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </NewAppLayout>
  )
}
