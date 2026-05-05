'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Check, X, AlertCircle } from 'lucide-react'

interface ProcessAllocationRequestDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  requestId?: string
  departmentName?: string
  itemType?: string
  quantity?: number
  reason?: string
  currentStock?: number
}

export function ProcessAllocationRequestDialog({
  open,
  onOpenChange,
  requestId,
  departmentName,
  itemType,
  quantity,
  reason,
  currentStock = 0,
}: ProcessAllocationRequestDialogProps) {
  const [rejectionReason, setRejectionReason] = useState('')
  const [isApproving, setIsApproving] = useState(false)

  const isStockSufficient = currentStock >= (quantity || 0)

  const handleApprove = () => {
    setIsApproving(true)
    console.log('[v0] Approved request:', {
      requestId,
      department: departmentName,
      item: itemType,
      quantity,
      timestamp: new Date().toISOString(),
    })
    // Simulate API call
    setTimeout(() => {
      setIsApproving(false)
      onOpenChange(false)
    }, 500)
  }

  const handleReject = () => {
    console.log('[v0] Rejected request:', {
      requestId,
      rejectionReason,
      timestamp: new Date().toISOString(),
    })
    // Simulate API call
    setTimeout(() => {
      setRejectionReason('')
      onOpenChange(false)
    }, 500)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Xử lý Yêu Cầu Cấp Phát (UC-1.4)</DialogTitle>
          <DialogDescription>
            Duyệt hoặc từ chối yêu cầu cấp phát từ khoa/phòng
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Request Details */}
          <Card className="border-2 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Chi Tiết Yêu Cầu</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <Label className="text-muted-foreground">Mã Yêu Cầu</Label>
                  <p className="font-medium">{requestId || 'REQ-001'}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Trạng Thái</Label>
                  <Badge className="bg-yellow-100 text-yellow-800">Chờ xử lý</Badge>
                </div>
                <div className="col-span-2">
                  <Label className="text-muted-foreground">Khoa/Phòng Yêu Cầu</Label>
                  <p className="font-medium">{departmentName || 'Phòng Khám'}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Loại Tài Sản</Label>
                  <p className="font-medium">{itemType || 'Thiết bị Y tế'}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Số Lượng Yêu Cầu</Label>
                  <p className="font-medium">{quantity || 0}</p>
                </div>
              </div>
              {reason && (
                <div>
                  <Label className="text-muted-foreground">Lý Do</Label>
                  <p className="text-sm">{reason}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stock Check */}
          <Card className={isStockSufficient ? 'border-green-200' : 'border-red-200'}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                {isStockSufficient ? (
                  <Check className="w-5 h-5 text-green-600" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600" />
                )}
                Kiểm Tra Tồn Kho
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between items-center">
                <span>Tồn Kho Hiện Tại:</span>
                <span className="font-bold text-lg">{currentStock}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Số Lượng Yêu Cầu:</span>
                <span className="font-bold">{quantity || 0}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Khả Dụng:</span>
                  <span
                    className={`font-bold text-lg ${
                      isStockSufficient ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {Math.max(0, currentStock - (quantity || 0))}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rejection Reason (if rejecting) */}
          {!isApproving && (
            <div className="space-y-2">
              <Label htmlFor="rejection-reason">Lý Do Từ Chối (nếu có)</Label>
              <Input
                id="rejection-reason"
                placeholder="Nhập lý do từ chối yêu cầu..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="text-sm"
              />
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="flex-1"
          >
            Hủy
          </Button>
          <Button
            variant="destructive"
            onClick={handleReject}
            className="flex-1"
            disabled={isApproving}
          >
            <X className="w-4 h-4 mr-2" />
            Từ Chối
          </Button>
          <Button
            onClick={handleApprove}
            disabled={!isStockSufficient || isApproving}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            <Check className="w-4 h-4 mr-2" />
            Duyệt
          </Button>
        </div>

        {!isStockSufficient && (
          <div className="bg-red-50 border border-red-200 rounded p-3 text-sm text-red-800">
            <p className="font-medium mb-1">Không thể duyệt</p>
            <p>Tồn kho không đủ để cấp phát theo yêu cầu.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
