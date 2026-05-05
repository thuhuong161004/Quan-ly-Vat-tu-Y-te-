'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

interface UpdateEquipmentDetailsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UpdateEquipmentDetailsDialog({
  open,
  onOpenChange,
}: UpdateEquipmentDetailsDialogProps) {
  const [formData, setFormData] = useState({
    name: 'Máy Siêu Âm A',
    serialNumber: 'USM-001',
    category: 'Chẩn Đoán',
    location: 'Phòng Khám 101',
    manufacturer: 'GE Healthcare',
    model: 'LOGIQ S8',
    yearOfManufacture: '2021',
    warrantyExpiry: '2025-12-31',
    warrantyProvider: 'GE Healthcare Vietnam',
    warrantyPhone: '1900-XXXX',
    condition: 'excellent',
    notes: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Update Equipment Details:', formData)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Cập Nhật Thông Tin Chi Tiết Thiết Bị</DialogTitle>
          <DialogDescription>
            Cập nhật thông tin chi tiết, kỹ thuật và bảo hành của thiết bị
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Basic Info */}
          <div className="space-y-3 border-b pb-4">
            <h3 className="font-semibold text-sm">Thông Tin Cơ Bản</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Tên Thiết Bị</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="serialNumber">Số Serial</Label>
                <Input
                  id="serialNumber"
                  value={formData.serialNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, serialNumber: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Danh Mục</Label>
                <Select value={formData.category} onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }>
                  <SelectTrigger id="category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Chẩn Đoán">Chẩn Đoán</SelectItem>
                    <SelectItem value="Điều Trị">Điều Trị</SelectItem>
                    <SelectItem value="Hỗ Trợ">Hỗ Trợ</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Nơi Đặt</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Technical Specs */}
          <div className="space-y-3 border-b pb-4">
            <h3 className="font-semibold text-sm">Thông Số Kỹ Thuật</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="manufacturer">Nhà Sản Xuất</Label>
                <Input
                  id="manufacturer"
                  value={formData.manufacturer}
                  onChange={(e) =>
                    setFormData({ ...formData, manufacturer: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Mẫu Mã</Label>
                <Input
                  id="model"
                  value={formData.model}
                  onChange={(e) =>
                    setFormData({ ...formData, model: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearOfManufacture">Năm Sản Xuất</Label>
                <Input
                  id="yearOfManufacture"
                  type="number"
                  value={formData.yearOfManufacture}
                  onChange={(e) =>
                    setFormData({ ...formData, yearOfManufacture: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="condition">Tình Trạng</Label>
                <Select value={formData.condition} onValueChange={(value) =>
                  setFormData({ ...formData, condition: value })
                }>
                  <SelectTrigger id="condition">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">Xuất Sắc</SelectItem>
                    <SelectItem value="good">Tốt</SelectItem>
                    <SelectItem value="fair">Trung Bình</SelectItem>
                    <SelectItem value="poor">Yếu</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Warranty Info */}
          <div className="space-y-3 border-b pb-4">
            <h3 className="font-semibold text-sm">Thông Tin Bảo Hành</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="warrantyExpiry">Hạn Bảo Hành</Label>
                <Input
                  id="warrantyExpiry"
                  type="date"
                  value={formData.warrantyExpiry}
                  onChange={(e) =>
                    setFormData({ ...formData, warrantyExpiry: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="warrantyProvider">Nhà Cung Cấp Bảo Hành</Label>
                <Input
                  id="warrantyProvider"
                  value={formData.warrantyProvider}
                  onChange={(e) =>
                    setFormData({ ...formData, warrantyProvider: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="warrantyPhone">Số Điện Thoại Bảo Hành</Label>
                <Input
                  id="warrantyPhone"
                  value={formData.warrantyPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, warrantyPhone: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Ghi Chú</Label>
            <Textarea
              id="notes"
              placeholder="Nhập ghi chú thêm..."
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Hủy
            </Button>
            <Button type="submit" className="bg-primary">
              Cập Nhật
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
