'use client'

import { useState, useMemo, use } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, AlertCircle, Check, X, Clock } from 'lucide-react'
import Link from 'next/link'
import { mockAllocationRequests, AllocationRequest } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const priorityConfig = {
  low: { label: 'Thấp', color: 'bg-blue-100 text-blue-800' },
  normal: { label: 'Bình Thường', color: 'bg-green-100 text-green-800' },
  high: { label: 'Cao', color: 'bg-orange-100 text-orange-800' },
  urgent: { label: 'Khẩn Cấp', color: 'bg-red-100 text-red-800' },
}

const statusConfig = {
  pending: { label: 'Chờ Duyệt', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  approved: { label: 'Được Phê Duyệt', color: 'bg-green-100 text-green-800', icon: Check },
  rejected: { label: 'Bị Từ Chối', color: 'bg-red-100 text-red-800', icon: X },
  completed: { label: 'Hoàn Thành', color: 'bg-blue-100 text-blue-800', icon: Check },
}

export default function AllocationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const [showApproveDialog, setShowApproveDialog] = useState(false)
  const [showRejectDialog, setShowRejectDialog] = useState(false)
  const [rejectionReason, setRejectionReason] = useState('')

  // Find allocation request by ID
  const request: AllocationRequest | undefined = useMemo(
    () => mockAllocationRequests.find((r) => r.id === id),
    [id]
  )

  if (!request) {
    return (
      <NewAppLayout>
        <div className="space-y-6">
          <Link href="/requests/allocations">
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

  const StatusIcon = statusConfig[request.status].icon

  return (
    <NewAppLayout>
      <div className="space-y-6">
        <BreadcrumbNav 
          items={[
            { label: 'Yêu Cầu', href: '/requests' },
            { label: 'Cấp Phát', href: '/requests/allocations' },
            { label: `#${request.id}` }
          ]} 
        />

        <div className="flex items-center justify-between">
          <Link href="/requests/allocations">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Quay Lại
            </Button>
          </Link>
          {request.status === 'pending' && (
            <div className="flex gap-2">
              <Button 
                className="gap-2"
                onClick={() => setShowApproveDialog(true)}
              >
                <Check className="w-4 h-4" />
                Phê Duyệt
              </Button>
              <Button 
                variant="destructive" 
                className="gap-2"
                onClick={() => setShowRejectDialog(true)}
              >
                <X className="w-4 h-4" />
                Từ Chối
              </Button>
            </div>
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
                  <p className="text-xs text-muted-foreground mb-1">LOẠI TÀI SẢN</p>
                  <p className="font-medium capitalize">
                    {request.assetType === 'equipment' ? 'Thiết Bị Y Tế' : 'Vật Tư Y Tế'}
                  </p>
                </div>
                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Trạng Thái:</span>
                    <Badge className={cn(statusConfig[request.status].color, 'font-medium')}>
                      <StatusIcon className="w-3 h-3 mr-1 inline" />
                      {statusConfig[request.status].label}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Ưu Tiên:</span>
                    <Badge className={cn(priorityConfig[request.priority].color, 'font-medium')}>
                      {priorityConfig[request.priority].label}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Ngày Tạo Yêu Cầu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{request.createdDate}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {new Date(request.createdDate).toLocaleDateString('vi-VN', {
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
                <CardTitle>Thông Tin Người Yêu Cầu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-sm text-muted-foreground">Tên Người Yêu Cầu</span>
                  <span className="font-medium">{request.requesterName}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b">
                  <span className="text-sm text-muted-foreground">Phòng Ban</span>
                  <span className="font-medium">{request.department}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">ID Yêu Cầu</span>
                  <span className="font-mono text-sm font-medium">{request.requesterId}</span>
                </div>
              </CardContent>
            </Card>

            {/* Asset Details */}
            <Card>
              <CardHeader>
                <CardTitle>Chi Tiết Tài Sản Cần Cấp</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">TÊN TÀI SẢN</p>
                  <p className="text-lg font-bold">{request.assetName}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">SỐ LƯỢNG</p>
                    <p className="text-2xl font-bold text-primary">{request.quantity}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">ĐỘ ƯU TIÊN</p>
                    <Badge className={priorityConfig[request.priority].color}>
                      {priorityConfig[request.priority].label}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reason */}
            <Card>
              <CardHeader>
                <CardTitle>Lý Do Yêu Cầu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-foreground">
                  {request.reason}
                </p>
              </CardContent>
            </Card>

            {/* Approval Info */}
            {request.status !== 'pending' && (
              <Card className={request.status === 'approved' ? 'border-green-200 bg-green-50' : request.status === 'rejected' ? 'border-red-200 bg-red-50' : 'border-blue-200 bg-blue-50'}>
                <CardHeader>
                  <CardTitle className={request.status === 'approved' ? 'text-green-800' : request.status === 'rejected' ? 'text-red-800' : 'text-blue-800'}>
                    {request.status === 'approved' && 'Được Phê Duyệt'}
                    {request.status === 'rejected' && 'Bị Từ Chối'}
                    {request.status === 'completed' && 'Hoàn Thành'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {request.approvedBy && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Xử Lý Bởi</span>
                        <span className="font-medium">{request.approvedBy}</span>
                      </div>
                    </>
                  )}
                  {request.rejectionReason && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Lý Do Từ Chối</p>
                      <p className="text-sm font-medium">{request.rejectionReason}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Approval Dialog */}
        {showApproveDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Xác Nhận Phê Duyệt</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Bạn có chắc chắn muốn phê duyệt yêu cầu cấp phát {request.quantity} {request.assetName}?
                </p>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowApproveDialog(false)}
                    className="flex-1"
                  >
                    Hủy
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => {
                      setShowApproveDialog(false)
                      // Handle approval
                    }}
                  >
                    Xác Nhận
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Rejection Dialog */}
        {showRejectDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Từ Chối Yêu Cầu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Vui lòng nhập lý do từ chối yêu cầu này.
                </p>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Nhập lý do từ chối..."
                  className="w-full px-3 py-2 border border-input rounded-md text-sm resize-none"
                  rows={3}
                />
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setShowRejectDialog(false)
                      setRejectionReason('')
                    }}
                    className="flex-1"
                  >
                    Hủy
                  </Button>
                  <Button 
                    variant="destructive"
                    className="flex-1"
                    onClick={() => {
                      setShowRejectDialog(false)
                      setRejectionReason('')
                      // Handle rejection
                    }}
                  >
                    Xác Nhận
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
