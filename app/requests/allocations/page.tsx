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
import { Plus, AlertCircle, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth-context'
import { hasPermission } from '@/lib/permissions'
import { mockAllocationRequests, AllocationRequest } from '@/lib/mock-data'
import { RequestAllocationDialog } from '@/components/dialogs/request-allocation-dialog'
import { ProcessAllocationRequestDialog } from '@/components/dialogs/process-allocation-request-dialog'
import { FilterPanel, ActiveFilters, FilterField, FilterValues } from '@/components/filter-panel'

const statusConfig = {
  pending: { label: 'Chờ Xử Lý', color: 'bg-yellow-100 text-yellow-800' },
  approved: { label: 'Được Phê Duyệt', color: 'bg-green-100 text-green-800' },
  rejected: { label: 'Từ Chối', color: 'bg-red-100 text-red-800' },
  completed: { label: 'Hoàn Thành', color: 'bg-blue-100 text-blue-800' },
}

const priorityConfig = {
  low: { label: 'Thấp', color: 'bg-blue-100 text-blue-800' },
  normal: { label: 'Bình Thường', color: 'bg-gray-100 text-gray-800' },
  high: { label: 'Cao', color: 'bg-orange-100 text-orange-800' },
  urgent: { label: 'Khẩn Cấp', color: 'bg-red-100 text-red-800' },
}

// Filter configuration for allocation requests
const allocationFilterFields: FilterField[] = [
  {
    id: 'status',
    label: 'Trạng Thái',
    type: 'select',
    options: [
      { value: 'pending', label: 'Chờ Xử Lý' },
      { value: 'approved', label: 'Được Phê Duyệt' },
      { value: 'rejected', label: 'Từ Chối' },
      { value: 'completed', label: 'Hoàn Thành' },
    ],
  },
  {
    id: 'priority',
    label: 'Mức Độ Ưu Tiên',
    type: 'select',
    options: [
      { value: 'low', label: 'Thấp' },
      { value: 'normal', label: 'Bình Thường' },
      { value: 'high', label: 'Cao' },
      { value: 'urgent', label: 'Khẩn Cấp' },
    ],
  },
  {
    id: 'assetType',
    label: 'Loại Tài Sản',
    type: 'select',
    options: [
      { value: 'equipment', label: 'Thiết Bị' },
      { value: 'supplies', label: 'Vật Tư' },
    ],
  },
  {
    id: 'department',
    label: 'Khoa/Phòng',
    type: 'text',
    placeholder: 'Nhập tên khoa/phòng...',
  },
  {
    id: 'createdDate',
    label: 'Ngày Tạo',
    type: 'daterange',
  },
]

export default function AllocationRequestsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [addRequestOpen, setAddRequestOpen] = useState(false)
  const [processDialogOpen, setProcessDialogOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<AllocationRequest | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterValues, setFilterValues] = useState<FilterValues>({})

  const canRequestEquipment = hasPermission(user?.role, 'request_equipment')
  const canManageRequests = hasPermission(user?.role, 'allocate_equipment')

  // Filter requests based on user role
  const baseRequests = canManageRequests 
    ? mockAllocationRequests 
    : mockAllocationRequests.filter(r => r.requesterId === user?.id)

  // Apply search and filters
  const filteredRequests = useMemo(() => {
    return baseRequests.filter(request => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          request.assetName.toLowerCase().includes(query) ||
          request.requesterName.toLowerCase().includes(query) ||
          request.id.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Status filter
      if (filterValues.status && filterValues.status !== 'all') {
        if (request.status !== filterValues.status) return false
      }

      // Priority filter
      if (filterValues.priority && filterValues.priority !== 'all') {
        if (request.priority !== filterValues.priority) return false
      }

      // Asset type filter
      if (filterValues.assetType && filterValues.assetType !== 'all') {
        if (request.assetType !== filterValues.assetType) return false
      }

      // Department filter
      if (filterValues.department && typeof filterValues.department === 'string') {
        if (!request.department.toLowerCase().includes(filterValues.department.toLowerCase())) return false
      }

      // Created date range filter
      if (filterValues.createdDate) {
        const range = filterValues.createdDate as { from?: Date; to?: Date }
        const createdDate = new Date(request.createdDate)
        if (range.from && createdDate < range.from) return false
        if (range.to && createdDate > range.to) return false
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

  if (!canRequestEquipment && !canManageRequests) {
    return (
      <NewAppLayout>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900">Truy cập bị từ chối</h3>
                <p className="text-sm text-red-800 mt-1">
                  Vai trò của bạn không có quyền xem yêu cầu cấp phát.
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
      <RequestAllocationDialog 
        open={addRequestOpen}
        onOpenChange={setAddRequestOpen}
      />
      <ProcessAllocationRequestDialog
        open={processDialogOpen}
        onOpenChange={setProcessDialogOpen}
        requestId={selectedRequest?.id}
        departmentName={selectedRequest?.department}
        itemType={selectedRequest?.assetName}
        quantity={selectedRequest?.quantity}
        reason={selectedRequest?.reason}
      />
      <NewAppLayout>
        <div className="space-y-6">
          <BreadcrumbNav 
            items={[
              { label: 'Yêu Cầu', href: '/requests' },
              { label: 'Cấp Phát' }
            ]} 
          />

          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Yêu Cầu Cấp Phát</h1>
            {canRequestEquipment && (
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
                      placeholder="Tìm kiếm theo mã, tên tài sản, người gửi..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <FilterPanel
                    fields={allocationFilterFields}
                    values={filterValues}
                    onChange={setFilterValues}
                    onReset={() => setFilterValues({})}
                  />
                </div>
                <ActiveFilters
                  fields={allocationFilterFields}
                  values={filterValues}
                  onChange={setFilterValues}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Danh Sách Yêu Cầu Cấp Phát ({filteredRequests.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredRequests.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Mã Yêu Cầu</TableHead>
                        <TableHead>Người Gửi</TableHead>
                        <TableHead>Tài Sản</TableHead>
                        <TableHead>Số Lượng</TableHead>
                        <TableHead>Ưu Tiên</TableHead>
                        <TableHead>Ngày Tạo</TableHead>
                        <TableHead>Trạng Thái</TableHead>
                        <TableHead className="text-right">Hành Động</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-medium text-sm">{request.id}</TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <p className="font-medium">{request.requesterName}</p>
                              <p className="text-xs text-muted-foreground">{request.department}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm">
                            {request.assetName}
                            <span className="text-xs text-muted-foreground block">
                              ({request.assetType === 'equipment' ? 'Thiết Bị' : 'Vật Tư'})
                            </span>
                          </TableCell>
                          <TableCell className="text-sm">{request.quantity}</TableCell>
                          <TableCell>
                            <Badge className={cn(priorityConfig[request.priority].color, 'font-medium')}>
                              {priorityConfig[request.priority].label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">{request.createdDate}</TableCell>
                          <TableCell>
                            <Badge className={cn(statusConfig[request.status].color, 'font-medium')}>
                              {statusConfig[request.status].label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex gap-2 justify-end">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => window.location.href = `/requests/allocations/${request.id}`}
                              >
                                Chi Tiết
                              </Button>
                              {canManageRequests && request.status === 'pending' && (
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => {
                                    setSelectedRequest(request)
                                    setProcessDialogOpen(true)
                                  }}
                                >
                                  Xử Lý
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>Không có yêu cầu cấp phát</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </NewAppLayout>
    </>
  )
}
