'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { BreadcrumbNav } from '@/components/breadcrumb-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Plus, AlertCircle, Eye, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth-context'
import { hasPermission } from '@/lib/permissions'
import { mockRepairRequests, RepairRequest } from '@/lib/mock-data'
import { RequestRepairDialog } from '@/components/dialogs/request-repair-dialog'
import { FilterPanel, ActiveFilters, FilterField, FilterValues } from '@/components/filter-panel'

const statusConfig = {
  pending: { label: 'Chờ Xử Lý', color: 'bg-yellow-100 text-yellow-800' },
  in_progress: { label: 'Đang Xử Lý', color: 'bg-blue-100 text-blue-800' },
  completed: { label: 'Hoàn Thành', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Hủy', color: 'bg-gray-100 text-gray-800' },
}

const severityConfig = {
  low: { label: 'Thấp', color: 'bg-blue-100 text-blue-800' },
  medium: { label: 'Trung Bình', color: 'bg-yellow-100 text-yellow-800' },
  high: { label: 'Cao', color: 'bg-orange-100 text-orange-800' },
  critical: { label: 'Cấp Bách', color: 'bg-red-100 text-red-800' },
}

// Filter configuration for repair requests
const repairFilterFields: FilterField[] = [
  {
    id: 'status',
    label: 'Trạng Thái',
    type: 'select',
    options: [
      { value: 'pending', label: 'Chờ Xử Lý' },
      { value: 'in_progress', label: 'Đang Xử Lý' },
      { value: 'completed', label: 'Hoàn Thành' },
      { value: 'cancelled', label: 'Hủy' },
    ],
  },
  {
    id: 'severity',
    label: 'Mức Độ Nghiêm Trọng',
    type: 'select',
    options: [
      { value: 'low', label: 'Thấp' },
      { value: 'medium', label: 'Trung Bình' },
      { value: 'high', label: 'Cao' },
      { value: 'critical', label: 'Cấp Bách' },
    ],
  },
  {
    id: 'department',
    label: 'Khoa/Phòng',
    type: 'text',
    placeholder: 'Nhập tên khoa/phòng...',
  },
  {
    id: 'reportedDate',
    label: 'Ngày Báo Cáo',
    type: 'daterange',
  },
]

export default function RepairRequestsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [addRequestOpen, setAddRequestOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<RepairRequest | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterValues, setFilterValues] = useState<FilterValues>({})

  const canRequestRepair = hasPermission(user?.role, 'request_repair')
  const canManageRepairs = hasPermission(user?.role, 'handle_repair_requests')

  // Filter requests based on user role
  const baseRequests = canManageRepairs 
    ? mockRepairRequests 
    : mockRepairRequests.filter(r => r.requesterId === user?.id)

  // Apply search and filters
  const filteredRequests = useMemo(() => {
    return baseRequests.filter(request => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          request.equipmentName.toLowerCase().includes(query) ||
          request.requesterName.toLowerCase().includes(query) ||
          request.id.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Status filter
      if (filterValues.status && filterValues.status !== 'all') {
        if (request.status !== filterValues.status) return false
      }

      // Severity filter
      if (filterValues.severity && filterValues.severity !== 'all') {
        if (request.severity !== filterValues.severity) return false
      }

      // Department filter
      if (filterValues.department && typeof filterValues.department === 'string') {
        if (!request.department.toLowerCase().includes(filterValues.department.toLowerCase())) return false
      }

      // Reported date range filter
      if (filterValues.reportedDate) {
        const range = filterValues.reportedDate as { from?: Date; to?: Date }
        const reportedDate = new Date(request.reportedDate)
        if (range.from && reportedDate < range.from) return false
        if (range.to && reportedDate > range.to) return false
      }

      return true
    })
  }, [baseRequests, searchQuery, filterValues])

  if (isLoading) {
    return (
      <NewAppLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">Đang tải...</p>
        </div>
      </NewAppLayout>
    )
  }

  if (!canRequestRepair && !canManageRepairs) {
    return (
      <NewAppLayout>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900">Truy cập bị từ chối</h3>
                <p className="text-sm text-red-800 mt-1">
                  Vai trò của bạn không có quyền xem yêu cầu sửa chữa.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </NewAppLayout>
    )
  }

  return (
    <>
      <RequestRepairDialog 
        open={addRequestOpen}
        onOpenChange={setAddRequestOpen}
      />

      {selectedRequest && detailOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <CardTitle>Chi Tiết Yêu Cầu Sửa Chữa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">MÃ YÊU CẦU</p>
                <p className="font-medium text-sm">{selectedRequest.id}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">THIẾT BỊ</p>
                <p className="font-medium text-sm">{selectedRequest.equipmentName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">MÔ TẢ SỰ CỐ</p>
                <p className="text-sm">{selectedRequest.description}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">MỨC ĐỘ NGHIÊM TRỌNG</p>
                <Badge className={cn(severityConfig[selectedRequest.severity].color)}>
                  {severityConfig[selectedRequest.severity].label}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">TRẠNG THÁI</p>
                <Badge className={cn(statusConfig[selectedRequest.status].color)}>
                  {statusConfig[selectedRequest.status].label}
                </Badge>
              </div>
              {selectedRequest.notes && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">GHI CHÚ</p>
                  <p className="text-sm">{selectedRequest.notes}</p>
                </div>
              )}
              <div className="flex gap-2 pt-4">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setDetailOpen(false)}
                >
                  Đóng
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <NewAppLayout>
        <div className="space-y-6">
          <BreadcrumbNav 
            items={[
              { label: 'Yêu Cầu', href: '/requests' },
              { label: 'Sửa Chữa' }
            ]} 
          />

          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Yêu Cầu Sửa Chữa</h1>
            {canRequestRepair && (
              <Button 
                className="flex items-center gap-2"
                onClick={() => setAddRequestOpen(true)}
              >
                <Plus className="w-4 h-4" />
                Tạo Yêu Cầu
              </Button>
            )}
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Tìm kiếm theo mã, tên thiết bị, người gửi..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <FilterPanel
                    fields={repairFilterFields}
                    values={filterValues}
                    onChange={setFilterValues}
                    onReset={() => setFilterValues({})}
                  />
                </div>
                <ActiveFilters
                  fields={repairFilterFields}
                  values={filterValues}
                  onChange={setFilterValues}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Danh Sách Yêu Cầu Sửa Chữa ({filteredRequests.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredRequests.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Mã Yêu Cầu</TableHead>
                        <TableHead>Thiết Bị</TableHead>
                        <TableHead>Người Gửi</TableHead>
                        <TableHead>Mức Độ</TableHead>
                        <TableHead>Ngày Báo Cáo</TableHead>
                        <TableHead>Trạng Thái</TableHead>
                        <TableHead className="text-right">Hành Động</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-medium text-sm">{request.id}</TableCell>
                          <TableCell className="text-sm">{request.equipmentName}</TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <p className="font-medium">{request.requesterName}</p>
                              <p className="text-xs text-muted-foreground">{request.department}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={cn(severityConfig[request.severity].color, 'font-medium')}>
                              {severityConfig[request.severity].label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">{request.reportedDate}</TableCell>
                          <TableCell>
                            <Badge className={cn(statusConfig[request.status].color, 'font-medium')}>
                              {statusConfig[request.status].label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => window.location.href = `/requests/repairs/${request.id}`}
                            >
                              Chi Tiết
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>Không có yêu cầu sửa chữa</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </NewAppLayout>
    </>
  )
}
