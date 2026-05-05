'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { Button } from '@/components/ui/button'
import { MaintenancePlanDialog } from '@/components/dialogs/maintenance-plan-dialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Plus, Search, Filter, Calendar, Wrench, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mockMaintenancePlans, mockRepairRequests } from '@/lib/mock-data'
import { FilterPanel, ActiveFilters, FilterField, FilterValues } from '@/components/filter-panel'
import { useAuth } from '@/lib/auth-context'

const statusConfig = {
  completed: { label: 'Hoàn Thành', color: 'bg-green-100 text-green-800' },
  scheduled: { label: 'Đã Lên Lịch', color: 'bg-blue-100 text-blue-800' },
  'in-progress': { label: 'Đang Thực Hiện', color: 'bg-purple-100 text-purple-800' },
  overdue: { label: 'Quá Hạn', color: 'bg-red-100 text-red-800' },
}

const priorityConfig = {
  low: { label: 'Thấp', color: 'bg-green-100 text-green-800' },
  medium: { label: 'Trung Bình', color: 'bg-orange-100 text-orange-800' },
  high: { label: 'Cao', color: 'bg-red-100 text-red-800' },
}

// Filter configuration for maintenance
const maintenanceFilterFields: FilterField[] = [
  {
    id: 'status',
    label: 'Trạng Thái',
    type: 'select',
    options: [
      { value: 'scheduled', label: 'Đã Lên Lịch' },
      { value: 'in-progress', label: 'Đang Thực Hiện' },
      { value: 'completed', label: 'Hoàn Thành' },
      { value: 'overdue', label: 'Quá Hạn' },
    ],
  },
  {
    id: 'maintenanceType',
    label: 'Loại Bảo Trì',
    type: 'select',
    options: [
      { value: 'preventive', label: 'Phòng Ngừa' },
      { value: 'corrective', label: 'Sửa Chữa' },
    ],
  },
  {
    id: 'priority',
    label: 'Mức Độ Ưu Tiên',
    type: 'select',
    options: [
      { value: 'low', label: 'Thấp' },
      { value: 'medium', label: 'Trung Bình' },
      { value: 'high', label: 'Cao' },
    ],
  },
  {
    id: 'technician',
    label: 'Kỹ Thuật Viên',
    type: 'text',
    placeholder: 'Nhập tên kỹ thuật viên...',
  },
  {
    id: 'scheduledDate',
    label: 'Ngày Lên Lịch',
    type: 'daterange',
  },
]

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
      { value: 'critical', label: 'Khẩn Cấp' },
    ],
  },
]

export default function MaintenancePage() {
  const router = useRouter()
  const { user } = useAuth()
  const [planDialogOpen, setPlanDialogOpen] = useState(false)
  const [approveDialogOpen, setApproveDialogOpen] = useState(false)
  const [selectedRepair, setSelectedRepair] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [maintenanceFilterValues, setMaintenanceFilterValues] = useState<FilterValues>({})
  const [repairFilterValues, setRepairFilterValues] = useState<FilterValues>({})

  // Filter maintenance plans
  const filteredMaintenancePlans = useMemo(() => {
    return mockMaintenancePlans.filter(maintenance => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          maintenance.equipmentName.toLowerCase().includes(query) ||
          maintenance.technician.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Status filter
      if (maintenanceFilterValues.status && maintenanceFilterValues.status !== 'all') {
        if (maintenance.status !== maintenanceFilterValues.status) return false
      }

      // Maintenance type filter
      if (maintenanceFilterValues.maintenanceType && maintenanceFilterValues.maintenanceType !== 'all') {
        if (maintenance.maintenanceType !== maintenanceFilterValues.maintenanceType) return false
      }

      // Priority filter
      if (maintenanceFilterValues.priority && maintenanceFilterValues.priority !== 'all') {
        if (maintenance.priority !== maintenanceFilterValues.priority) return false
      }

      // Technician filter
      if (maintenanceFilterValues.technician && typeof maintenanceFilterValues.technician === 'string') {
        if (!maintenance.technician.toLowerCase().includes(maintenanceFilterValues.technician.toLowerCase())) return false
      }

      // Scheduled date range filter
      if (maintenanceFilterValues.scheduledDate) {
        const range = maintenanceFilterValues.scheduledDate as { from?: Date; to?: Date }
        const scheduledDate = new Date(maintenance.scheduledDate)
        if (range.from && scheduledDate < range.from) return false
        if (range.to && scheduledDate > range.to) return false
      }

      return true
    })
  }, [searchQuery, maintenanceFilterValues])

  // Filter repair requests
  const filteredRepairRequests = useMemo(() => {
    return mockRepairRequests.filter(repair => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          repair.equipmentName.toLowerCase().includes(query) ||
          repair.requesterName.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Status filter
      if (repairFilterValues.status && repairFilterValues.status !== 'all') {
        if (repair.status !== repairFilterValues.status) return false
      }

      // Severity filter
      if (repairFilterValues.severity && repairFilterValues.severity !== 'all') {
        if (repair.severity !== repairFilterValues.severity) return false
      }

      return true
    })
  }, [searchQuery, repairFilterValues])

  return (
    <>
    <MaintenancePlanDialog open={planDialogOpen} onOpenChange={setPlanDialogOpen} />
    <NewAppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Quản Lý Bảo Trì & Sửa Chữa</h1>
        <p className="text-muted-foreground">
          Lên lịch bảo trì dự phòng và quản lý các yêu cầu sửa chữa khẩn cấp
        </p>
            <p className="text-muted-foreground mt-2">
              Lịch bảo trì định kỳ và sửa chữa thiết bị y tế
            </p>
          </div>
          <Button 
            className="flex items-center gap-2 bg-primary"
            onClick={() => setPlanDialogOpen(true)}
          >
            <Plus className="w-4 h-4" />
            Lên Lịch Bảo Trì
          </Button>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Quá Hạn</p>
                <p className="text-3xl font-bold text-red-600 mt-2">2</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Đang Thực Hiện</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">2</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Đã Lên Lịch</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">1</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Hoàn Thành</p>
                <p className="text-3xl font-bold text-green-600 mt-2">1</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Tìm kiếm theo tên thiết bị, kỹ thuật viên..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <FilterPanel
                  fields={maintenanceFilterFields}
                  values={maintenanceFilterValues}
                  onChange={setMaintenanceFilterValues}
                  onReset={() => setMaintenanceFilterValues({})}
                />
              </div>
              <ActiveFilters
                fields={maintenanceFilterFields}
                values={maintenanceFilterValues}
                onChange={setMaintenanceFilterValues}
              />
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Plans Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Lên Kế Hoạch Bảo Trì ({filteredMaintenancePlans.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Thiết Bị</TableHead>
                    <TableHead>Loại Bảo Trì</TableHead>
                    <TableHead>Lịch Bảo Trì</TableHead>
                    <TableHead>Kỹ Thuật Viên</TableHead>
                    <TableHead>Ưu Tiên</TableHead>
                    <TableHead>Trạng Thái</TableHead>
                    <TableHead className="text-right">Hành Động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMaintenancePlans.map((maintenance) => (
                    <TableRow key={maintenance.id}>
                      <TableCell className="font-medium">
                        {maintenance.equipmentName}
                      </TableCell>
                      <TableCell className="text-sm capitalize">
                        {maintenance.maintenanceType === 'preventive' ? 'Phòng Ngừa' : 'Sửa Chữa'}
                      </TableCell>
                      <TableCell className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        {maintenance.scheduledDate}
                      </TableCell>
                      <TableCell className="text-sm">
                        {maintenance.technician}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn(
                            {
                              'low': 'bg-green-100 text-green-800',
                              'medium': 'bg-orange-100 text-orange-800',
                              'high': 'bg-red-100 text-red-800',
                            }[maintenance.priority],
                            'font-medium'
                          )}
                          variant="secondary"
                        >
                          {{
                            'low': 'Thấp',
                            'medium': 'Trung Bình',
                            'high': 'Cao',
                          }[maintenance.priority]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn(
                            {
                              'completed': 'bg-green-100 text-green-800',
                              'scheduled': 'bg-blue-100 text-blue-800',
                              'in-progress': 'bg-purple-100 text-purple-800',
                              'overdue': 'bg-red-100 text-red-800',
                            }[maintenance.status],
                            'font-medium'
                          )}
                          variant="secondary"
                        >
                          {{
                            'completed': 'Hoàn Thành',
                            'scheduled': 'Đã Lên Lịch',
                            'in-progress': 'Đang Thực Hiện',
                            'overdue': 'Quá Hạn',
                          }[maintenance.status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => window.location.href = `/maintenance/${maintenance.id}`}
                        >
                          Chi Tiết
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Repair Requests Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Xử Lý Yêu Cầu Bảo Trì/Sửa Chữa ({filteredRepairRequests.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Thiết Bị</TableHead>
                    <TableHead>Mô Tả Sự Cố</TableHead>
                    <TableHead>Người Báo Cáo</TableHead>
                    <TableHead>Mức Độ</TableHead>
                    <TableHead>Trạng Thái</TableHead>
                    <TableHead className="text-right">Hành Động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRepairRequests.map((repair) => (
                    <TableRow key={repair.id}>
                      <TableCell className="font-medium">
                        {repair.equipmentName}
                      </TableCell>
                      <TableCell className="text-sm max-w-xs">
                        {repair.description}
                      </TableCell>
                      <TableCell className="text-sm">
                        {repair.requesterName}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn(
                            {
                              'low': 'bg-green-100 text-green-800',
                              'medium': 'bg-yellow-100 text-yellow-800',
                              'high': 'bg-orange-100 text-orange-800',
                              'critical': 'bg-red-100 text-red-800',
                            }[repair.severity],
                            'font-medium'
                          )}
                          variant="secondary"
                        >
                          {{
                            'low': 'Thấp',
                            'medium': 'Trung Bình',
                            'high': 'Cao',
                            'critical': 'Khẩn Cấp',
                          }[repair.severity]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn(
                            {
                              'pending': 'bg-yellow-100 text-yellow-800',
                              'in_progress': 'bg-blue-100 text-blue-800',
                              'completed': 'bg-green-100 text-green-800',
                              'cancelled': 'bg-gray-100 text-gray-800',
                            }[repair.status],
                            'font-medium'
                          )}
                          variant="secondary"
                        >
                          {{
                            'pending': 'Chờ Xử Lý',
                            'in_progress': 'Đang Xử Lý',
                            'completed': 'Hoàn Thành',
                            'cancelled': 'Hủy',
                          }[repair.status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => window.location.href = `/requests/repairs/${repair.id}`}
                        >
                          Chi Tiết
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
    </>
  )
}
