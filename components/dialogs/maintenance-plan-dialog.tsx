'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { X } from 'lucide-react'

interface MaintenancePlanDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MaintenancePlanDialog({ open, onOpenChange }: MaintenancePlanDialogProps) {
  const [formData, setFormData] = useState({
    equipment: '',
    cycle: 'monthly',
    startDate: new Date().toISOString().split('T')[0],
    content: '',
    notes: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Creating maintenance plan:', formData)
    onOpenChange(false)
  }

  if (!open) return null

  const equipmentList = ['Máy Siêu Âm A', 'Máy X-Quang', 'Máy ECG', 'Máy Thở']
  const cycles = [
    { value: 'weekly', label: 'Hàng tuần' },
    { value: 'biweekly', label: 'Hai tuần một lần' },
    { value: 'monthly', label: 'Hàng tháng' },
    { value: 'quarterly', label: 'Quý' },
    { value: 'annually', label: 'Hàng năm' },
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Lập kế hoạch bảo trì</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Thiết bị *</label>
              <select
                name="equipment"
                value={formData.equipment}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-input rounded-md"
                required
              >
                <option value="">Chọn thiết bị</option>
                {equipmentList.map(eq => (
                  <option key={eq} value={eq}>{eq}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Chu kỳ bảo trì *</label>
              <select
                name="cycle"
                value={formData.cycle}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-input rounded-md"
              >
                {cycles.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Ngày bắt đầu *</label>
              <Input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">Nội dung bảo trì *</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                placeholder="VD: Kiểm tra, lau chùi, hiệu chuẩn..."
                className="w-full px-3 py-2 border border-input rounded-md min-h-20 resize-none"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">Ghi chú</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Ghi chú thêm..."
                className="w-full px-3 py-2 border border-input rounded-md min-h-16 resize-none"
              />
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Hủy
              </Button>
              <Button type="submit" className="bg-primary">
                Lưu
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
