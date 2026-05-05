'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, X } from 'lucide-react'

interface AddEquipmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddEquipmentDialog({ open, onOpenChange }: AddEquipmentDialogProps) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    group: '',
    manufacturer: '',
    model: '',
    serial: '',
    purchaseDate: '',
    department: '',
    status: 'Đang sử dụng',
    value: '',
    notes: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Submitting equipment:', formData)
    // TODO: Send to backend API
    setFormData({
      code: '',
      name: '',
      group: '',
      manufacturer: '',
      model: '',
      serial: '',
      purchaseDate: '',
      department: '',
      status: 'Đang sử dụng',
      value: '',
      notes: '',
    })
    onOpenChange(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Thêm mới thiết bị y tế</CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Mã thiết bị *</label>
                <Input
                  name="code"
                  value={formData.code}
                  onChange={handleInputChange}
                  placeholder="VD: TBYT-001"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Tên thiết bị *</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="VD: Máy siêu âm B"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Nhóm thiết bị *</label>
                <select
                  name="group"
                  value={formData.group}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-input rounded-md"
                  required
                >
                  <option value="">Chọn nhóm</option>
                  <option value="Chẩn đoán">Chẩn đoán</option>
                  <option value="Điều trị">Điều trị</option>
                  <option value="Hỗ trợ">Hỗ trợ</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Hãng sản xuất *</label>
                <Input
                  name="manufacturer"
                  value={formData.manufacturer}
                  onChange={handleInputChange}
                  placeholder="VD: GE Healthcare"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Model</label>
                <Input
                  name="model"
                  value={formData.model}
                  onChange={handleInputChange}
                  placeholder="VD: S830"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Số serial</label>
                <Input
                  name="serial"
                  value={formData.serial}
                  onChange={handleInputChange}
                  placeholder="VD: SN-123456"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Ngày mua *</label>
                <Input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Khoa/Phòng *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-input rounded-md"
                  required
                >
                  <option value="">Chọn khoa/phòng</option>
                  <option value="Khoa Ngoại">Khoa Ngoại</option>
                  <option value="Khoa Nội">Khoa Nội</option>
                  <option value="Khoa Sản">Khoa Sản</option>
                  <option value="Khoa Nhi">Khoa Nhi</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Tình trạng *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-input rounded-md"
                >
                  <option value="Đang sử dụng">Đang sử dụng</option>
                  <option value="Bảo trì">Bảo trì</option>
                  <option value="Hỏng">Hỏng</option>
                  <option value="Ngừng sử dụng">Ngừng sử dụng</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Giá trị (VND)</label>
                <Input
                  type="number"
                  name="value"
                  value={formData.value}
                  onChange={handleInputChange}
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Ghi chú</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Ghi chú thêm..."
                className="w-full px-3 py-2 border border-input rounded-md min-h-24 resize-none"
              />
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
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
