'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

export default function EquipmentDetailPage() {
  const router = useRouter()
  const { isLoading, isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading || !isAuthenticated) {
    return null
  }

  const equipment = {
    id: 'SU-001',
    name: 'Máy Siêu Âm',
    serial: 'SN-2023-001',
    category: 'Chẩn Đoán',
    location: 'Phòng Khám Tim Mạch',
    manufacturer: 'General Electric',
    model: 'GE Logiq E10',
    power: '60W',
    frequency: '2-18 MHz',
    size: '40cm',
    dimensions: '120 x 85 x 35cm',
    weight: '28kg',
    price: '250.000.000 đ',
    status: 'Hoạt Động',
    purchaseDate: '2021-03-15',
    warranty: '2026-03-15',
    owner: 'Bệnh Viện Đa Khoa',
    lastMaintenance: '2024-11-10',
  }

  const maintenanceHistory = [
    { date: '2024-11-10', type: 'Phòng Ngừa', technician: 'Kỹ Sư Trần', notes: 'Bảo trì định kỳ - Kiểm tra chất lượng hình ảnh', cost: '2.500.000 đ', status: 'Hoàn Thành' },
    { date: '2024-08-20', type: 'Phòng Ngừa', technician: 'Kỹ Sư Phạm', notes: 'Về sinh vệ bảo trì hệ thống', cost: '1.500.000 đ', status: 'Hoàn Thành' },
  ]

  return (
    <NewAppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4" /> Quay Lại
          </Button>
          <h1 className="text-2xl font-bold">Chi Tiết Thiết Bị</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Basic Info */}
          <Card className="lg:col-span-1">
            <CardContent className="pt-6 space-y-4">
              <div>
                <h2 className="text-xl font-bold">{equipment.name}</h2>
                <p className="text-sm text-muted-foreground">{equipment.serial}</p>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">DANH MỤC</p>
                  <p className="font-medium">{equipment.category}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">VỊ TRÍ</p>
                  <p className="font-medium">{equipment.location}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">TRẠNG THÁI</p>
                  <Badge className="bg-green-100 text-green-700 mt-1">{equipment.status}</Badge>
                </div>
              </div>

              <div className="pt-4 border-t space-y-2">
                <p className="text-xs text-muted-foreground">GIÁ TRỊ TÀI SẢN</p>
                <p className="text-2xl font-bold text-green-600">{equipment.price}</p>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" className="flex-1 text-sm" size="sm">
                  <Edit2 className="w-4 h-4 mr-1" /> Cập Nhật
                </Button>
                <Button variant="outline" className="flex-1 text-sm text-red-600 hover:text-red-700" size="sm">
                  <Trash2 className="w-4 h-4 mr-1" /> Xóa
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Right: Detailed Info */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Thông Số Kỹ Thuật</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">NHÀ SẢN XUẤT</p>
                  <p className="font-medium">{equipment.manufacturer}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">MẪU MÃ</p>
                  <p className="font-medium">{equipment.model}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">CÔNG SUẤT</p>
                  <p className="font-medium">{equipment.power}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">TẦN SỐ</p>
                  <p className="font-medium">{equipment.frequency}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">ĐỘ SÂU QUÉT</p>
                  <p className="font-medium">{equipment.size}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">KÍCH THƯỚC</p>
                  <p className="font-medium">{equipment.dimensions}</p>
                </div>
              </div>

              <div className="pt-4 border-t space-y-4">
                <h3 className="font-semibold">Thông Tin Mua & Bảo Hành</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Ngày Mua</p>
                    <p className="font-medium">{equipment.purchaseDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Hạn Bảo Hành</p>
                    <p className="font-medium">
                      <Badge className="bg-green-100 text-green-700">{equipment.warranty}</Badge>
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Chủ Sở Hữu</p>
                    <p className="font-medium">{equipment.owner}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Bảo Trị Cuối</p>
                    <p className="font-medium">{equipment.lastMaintenance}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Maintenance History */}
        <Card>
          <CardHeader>
            <CardTitle>Lịch Sử Bảo Trì (2)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ngày</TableHead>
                    <TableHead>Loại Bảo Trì</TableHead>
                    <TableHead>Kỹ Thuật Viên</TableHead>
                    <TableHead>Mô Tả</TableHead>
                    <TableHead>Chi Phí</TableHead>
                    <TableHead>Trạng Thái</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {maintenanceHistory.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.type}</TableCell>
                      <TableCell>{item.technician}</TableCell>
                      <TableCell className="text-sm">{item.notes}</TableCell>
                      <TableCell>{item.cost}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-700">{item.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </NewAppLayout>
  )
}
