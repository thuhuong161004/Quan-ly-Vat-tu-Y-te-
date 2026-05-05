'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { X, Trash2 } from 'lucide-react'

interface ImportSuppliesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface SupplyItem {
  id: string
  code: string
  quantity: string
  expiryDate: string
}

export function ImportSuppliesDialog({ open, onOpenChange }: ImportSuppliesDialogProps) {
  const [formData, setFormData] = useState({
    supplier: '',
    importDate: new Date().toISOString().split('T')[0],
    notes: '',
  })

  const [items, setItems] = useState<SupplyItem[]>([{
    id: '1',
    code: '',
    quantity: '',
    expiryDate: '',
  }])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleItemChange = (id: string, field: string, value: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const addItem = () => {
    setItems(prev => [...prev, {
      id: Date.now().toString(),
      code: '',
      quantity: '',
      expiryDate: '',
    }])
  }

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(prev => prev.filter(item => item.id !== id))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Importing supplies:', { ...formData, items })
    onOpenChange(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Nhập kho vật tư</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Nhà cung cấp *</label>
                <Input
                  name="supplier"
                  value={formData.supplier}
                  onChange={handleInputChange}
                  placeholder="VD: Công ty A"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Ngày nhập *</label>
                <Input
                  type="date"
                  name="importDate"
                  value={formData.importDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Ghi chú</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Ghi chú..."
                className="w-full px-3 py-2 border border-input rounded-md min-h-16 resize-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Thêm vật tư *</label>
              <div className="space-y-3">
                {items.map((item, idx) => (
                  <div key={item.id} className="flex gap-2 items-end">
                    <div className="flex-1">
                      <label className="text-xs text-muted-foreground">Mã vật tư</label>
                      <Input
                        value={item.code}
                        onChange={(e) => handleItemChange(item.id, 'code', e.target.value)}
                        placeholder="VD: VT-001"
                        required
                      />
                    </div>
                    <div className="w-24">
                      <label className="text-xs text-muted-foreground">Số lượng</label>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                        placeholder="0"
                        required
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-muted-foreground">Hạn sử dụng</label>
                      <Input
                        type="date"
                        value={item.expiryDate}
                        onChange={(e) => handleItemChange(item.id, 'expiryDate', e.target.value)}
                      />
                    </div>
                    {items.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addItem}
                className="mt-3"
              >
                + Thêm dòng
              </Button>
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
