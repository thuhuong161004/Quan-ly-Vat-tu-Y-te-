'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { X, AlertCircle } from 'lucide-react'

interface RequestRepairDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  equipmentId?: string
  equipmentName?: string
}

export function RequestRepairDialog({ 
  open, 
  onOpenChange, 
  equipmentId,
  equipmentName 
}: RequestRepairDialogProps) {
  const [formData, setFormData] = useState({
    description: '',
    severity: 'medium',
    detectedTime: new Date().toISOString().split('T')[0],
    additionalNotes: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Sending repair request:', { equipmentId, equipmentName, ...formData })
    setSubmitted(true)
    setTimeout(() => {
      onOpenChange(false)
      setSubmitted(false)
      setFormData({
        description: '',
        severity: 'medium',
        detectedTime: new Date().toISOString().split('T')[0],
        additionalNotes: '',
      })
    }, 2000)
  }

  if (!open) return null

  const severityOptions = [
    { value: 'low', label: 'Thấp - Không ảnh hưởng đến hoạt động', color: 'text-blue-600' },
    { value: 'medium', label: 'Trung Bình - Ảnh hưởng một phần', color: 'text-yellow-600' },
    { value: 'high', label: 'Cao - Ảnh hưởng toàn bộ hoạt động', color: 'text-orange-600' },
    { value: 'critical', label: 'Cấp Bách - Nguy hiểm, ngừng sử dụng ngay', color: 'text-red-600' },
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Yêu Cầu Sửa Chữa Thiết Bị</CardTitle>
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
                  Yêu cầu sửa chữa đã được ghi nhận. Bộ phận kỹ thuật sẽ xem xét và liên hệ với bạn sớm nhất.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {equipmentName && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium">Thiết bị: {equipmentName}</p>
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="severity" className="text-sm font-medium">
                  Mức Độ Nghiêm Trọng *
                </Label>
                <select
                  id="severity"
                  name="severity"
                  value={formData.severity}
                  onChange={handleInputChange}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md text-sm"
                >
                  {severityOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="detectedTime" className="text-sm font-medium">
                  Thời Gian Phát Hiện *
                </Label>
                <input
                  id="detectedTime"
                  type="date"
                  name="detectedTime"
                  value={formData.detectedTime}
                  onChange={handleInputChange}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md text-sm"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-sm font-medium">
                  Mô Tả Sự Cố *
                </Label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Mô tả chi tiết lỗi hoặc vấn đề của thiết bị..."
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md text-sm resize-none"
                  rows={4}
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {formData.description.length}/500 ký tự
                </p>
              </div>

              <div>
                <Label htmlFor="additionalNotes" className="text-sm font-medium">
                  Ghi Chú Bổ Sung
                </Label>
                <textarea
                  id="additionalNotes"
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  placeholder="Thông tin bổ sung về tình trạng thiết bị..."
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md text-sm resize-none"
                  rows={2}
                />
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
