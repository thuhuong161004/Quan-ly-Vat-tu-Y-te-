'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X } from 'lucide-react'

interface EquipmentStatusDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  equipmentName?: string
}

export function EquipmentStatusDialog({ open, onOpenChange, equipmentName }: EquipmentStatusDialogProps) {
  const [formData, setFormData] = useState({
    status: 'Đang sử dụng',
    notes: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Updating equipment status:', formData)
    onOpenChange(false)
  }

  if (!open) return null

  const statuses = ['Đang sử dụng', 'Bảo trì', 'Hỏng', 'Ngừng sử dụng']

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Cập nhật tình trạng thiết bị</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Thiết bị: {equipmentName}</label>
            </div>

            <div>
              <label className="text-sm font-medium">Trạng thái mới *</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                className="w-full px-3 py-2 border border-input rounded-md"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Ghi chú</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Lý do thay đổi trạng thái..."
                className="w-full px-3 py-2 border border-input rounded-md min-h-20 resize-none"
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
