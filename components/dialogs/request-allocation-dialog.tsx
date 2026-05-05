'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { X } from 'lucide-react'

interface RequestAllocationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RequestAllocationDialog({ open, onOpenChange }: RequestAllocationDialogProps) {
  const [formData, setFormData] = useState({
    assetType: 'equipment',
    assetName: '',
    quantity: '1',
    priority: 'normal',
    reason: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Sending allocation request:', formData)
    setSubmitted(true)
    setTimeout(() => {
      onOpenChange(false)
      setSubmitted(false)
      setFormData({
        assetType: 'equipment',
        assetName: '',
        quantity: '1',
        priority: 'normal',
        reason: '',
      })
    }, 2000)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Yêu Cầu Cấp Phát Thiết Bị / Vật Tư Y Tế</CardTitle>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => {
              onOpenChange(false)
              setSubmitted(false)
            }}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="space-y-4 py-8 text-center">
              <div className="flex justify-center">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-green-800">Gửi yêu cầu thành công</h3>
                <p className="text-sm text-green-700 mt-1">
                  Yêu cầu cấp phát của bạn đã được ghi nhận. Bộ phận quản lý sẽ xem xét trong thời gian sớm nhất.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="assetType" className="text-sm font-medium">Loại tài sản *</Label>
                <select
                  id="assetType"
                  name="assetType"
                  value={formData.assetType}
                  onChange={handleInputChange}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md text-sm"
                >
                  <option value="equipment">Thiết bị Y Tế</option>
                  <option value="supplies">Vật Tư Y Tế</option>
                </select>
              </div>

              <div>
                <Label htmlFor="assetName" className="text-sm font-medium">Tên tài sản *</Label>
                <Input
                  id="assetName"
                  type="text"
                  name="assetName"
                  value={formData.assetName}
                  onChange={handleInputChange}
                  placeholder="VD: Máy Siêu Âm, Khăn y tế..."
                  className="mt-1 text-sm"
                  required
                />
              </div>

              <div>
                <Label htmlFor="quantity" className="text-sm font-medium">Số lượng *</Label>
                <Input
                  id="quantity"
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  min="1"
                  className="mt-1 text-sm"
                  required
                />
              </div>

              <div>
                <Label htmlFor="priority" className="text-sm font-medium">Mức Độ Ưu Tiên *</Label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md text-sm"
                >
                  <option value="low">Thấp - Không gấp gáp</option>
                  <option value="normal">Bình Thường - Cần có trong thời gian gần</option>
                  <option value="high">Cao - Cần sớm để đảm bảo hoạt động</option>
                  <option value="urgent">Khẩn Cấp - Ảnh hưởng đến việc điều trị</option>
                </select>
              </div>

              <div>
                <Label htmlFor="reason" className="text-sm font-medium">Lý Do Yêu Cầu *</Label>
                <textarea
                  id="reason"
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  placeholder="Mô tả chi tiết lý do cần cấp phát..."
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md text-sm resize-none"
                  rows={3}
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {formData.reason.length}/300 ký tự
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => onOpenChange(false)}
                  className="flex-1"
                >
                  Hủy
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1"
                >
                  Gửi Yêu Cầu
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
