'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X } from 'lucide-react'

interface TransferEquipmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  equipmentName?: string
  currentDepartment?: string
}

export function TransferEquipmentDialog({ open, onOpenChange, equipmentName, currentDepartment }: TransferEquipmentDialogProps) {
  const [formData, setFormData] = useState({
    newDepartment: '',
    reason: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Transferring equipment:', formData)
    onOpenChange(false)
  }

  if (!open) return null

  const departments = ['Khoa Ngoại', 'Khoa Nội', 'Khoa Sản', 'Khoa Nhi', 'Khoa Nha', 'Khoa Phục hồi']

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Điều chuyển thiết bị</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-sm">
              <p><strong>Thiết bị:</strong> {equipmentName}</p>
              <p><strong>Khoa hiện tại:</strong> {currentDepartment}</p>
            </div>

            <div>
              <label className="text-sm font-medium">Khoa/Phòng đích *</label>
              <select
                value={formData.newDepartment}
                onChange={(e) => setFormData(prev => ({ ...prev, newDepartment: e.target.value }))}
                className="w-full px-3 py-2 border border-input rounded-md"
                required
              >
                <option value="">Chọn khoa/phòng</option>
                {departments.filter(d => d !== currentDepartment).map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Lý do điều chuyển</label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
                placeholder="Nhập lý do..."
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
