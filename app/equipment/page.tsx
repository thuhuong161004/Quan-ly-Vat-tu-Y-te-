'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Search, Filter } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

const equipmentList = [
  { id: 1, name: 'Máy Siêu Âm A', seri: 'USM-001', category: 'Chẩn Đoán', location: 'Phòng Khám 101', status: 'Hoạt Động', date: '2024-02-15' },
  { id: 2, name: 'Máy X-Quang', seri: 'XRA-001', category: 'Chẩn Đoán', location: 'Phòng X-Quang', status: 'Đang Bảo Trì', date: '2024-01-20' },
  { id: 3, name: 'Máy CT Scan', seri: 'CTS-001', category: 'Chẩn Đoán', location: 'Phòng CT', status: 'Hoạt Động', date: '2024-02-01' },
  { id: 4, name: 'Máy Theo Dõi Bệnh Nhân', seri: 'MON-001', category: 'Giám Sát', location: 'Phòng ICU', status: 'Hoạt Động', date: '2024-02-10' },
  { id: 5, name: 'Máy Thở Cơ Học', seri: 'VENT-001', category: 'Hỗ Trợ Sống', location: 'Phòng ICU', status: 'Hư Hỏng', date: '2024-01-10' },
]

const allocationRequests = [
  { id: 'REQ-001', department: 'Phòng Khám', item: 'Máy Do Huyết Áp', qty: 2, reason: 'Thiết bị hiển tại bị hỏng', status: 'Chờ xử lý' },
  { id: 'REQ-002', department: 'Phòng Phẫu Thuật', item: 'Máy Siêu Âm', qty: 1, reason: 'Cần thêm thiết bị cho phòng mới', status: 'Chờ xử lý' },
]

export default function EquipmentPage() {
  const router = useRouter()
  const { user, isLoading, isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading || !isAuthenticated) {
    return null
  }

  const getStatusColor = (status: string) => {
    if (status === 'Hoạt Động') return 'bg-green-100 text-green-700'
    if (status === 'Đang Bảo Trì') return 'bg-orange-100 text-orange-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <NewAppLayout>
      <div className="space-y-6">
        <BreadcrumbNav items={[{ label: 'Trang chủ' }, { label: 'Thiết Bị Y Tế' }]} />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Thiết Bị Y Tế</h1>
            <p className="text-muted-foreground">Quản lý toàn bộ thiết bị y tế của bệnh viện</p>
          </div>
          <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700">
            <Plus className="w-4 h-4 mr-2" /> Thêm Thiết Bị
          </Button>
        </div>

        {/* Search & Filter */}
        <Card>
          <CardContent className="pt-4">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Tìm kiếm theo tên, số sê-ri..." className="pl-9" />
              </div>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="w-4 h-4" /> Bộ Lọc
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Equipment Table */}
        <Card>
          <CardHeader>
            <CardTitle>Danh Sách Thiết Bị (5)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tên Thiết Bị</TableHead>
                    <TableHead>Số Sê-ri</TableHead>
                    <TableHead>Danh Mục Mục</TableHead>
                    <TableHead>Vị Trí</TableHead>
                    <TableHead>Trạng Thái</TableHead>
                    <TableHead>Bảo Trị Cuối</TableHead>
                    <TableHead>Hành Động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {equipmentList.map(item => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.seri}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                      </TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">Tình trạng</Button>
                          <Button variant="ghost" size="sm">Điều chuyển</Button>
                          <Button variant="ghost" size="sm">Chi Tiết</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Allocation Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Yêu Cầu Cấp Phát Chờ Xử Lý (2)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mã Yêu Cầu</TableHead>
                    <TableHead>Khoa/Phòng</TableHead>
                    <TableHead>Loại Tài Sản</TableHead>
                    <TableHead>Số Lượng</TableHead>
                    <TableHead>Lý Do</TableHead>
                    <TableHead>Trạng Thái</TableHead>
                    <TableHead>Hành Động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allocationRequests.map(req => (
                    <TableRow key={req.id}>
                      <TableCell className="font-medium">{req.id}</TableCell>
                      <TableCell>{req.department}</TableCell>
                      <TableCell>{req.item}</TableCell>
                      <TableCell>{req.qty}</TableCell>
                      <TableCell>{req.reason}</TableCell>
                      <TableCell>
                        <Badge className="bg-yellow-100 text-yellow-700">{req.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700">
                          Xử Lý
                        </Button>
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
