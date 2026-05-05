'use client'

import { useState, useMemo } from 'react'
import { NewAppLayout } from '@/components/new-app-layout'
import { Button } from '@/components/ui/button'
import { ImportSuppliesDialog } from '@/components/dialogs/import-supplies-dialog'
import { ExportSuppliesDialog } from '@/components/dialogs/export-supplies-dialog'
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
import { Plus, Search, Filter, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mockSupplies } from '@/lib/mock-data'
import { FilterPanel, ActiveFilters, FilterField, FilterValues } from '@/components/filter-panel'

// Supplies status configuration
const statusConfig = {
  normal: { label: 'Bình Thường', color: 'bg-green-100 text-green-800' },
  warning: { label: 'Cảnh Báo', color: 'bg-orange-100 text-orange-800' },
  expired: { label: 'Hết Hạn', color: 'bg-red-100 text-red-800' },
}

// Filter configuration for supplies
const suppliesFilterFields: FilterField[] = [
  {
    id: 'status',
    label: 'Trạng Thái',
    type: 'select',
    options: [
      { value: 'normal', label: 'Bình Thường' },
      { value: 'warning', label: 'Cảnh Báo' },
      { value: 'expired', label: 'Hết Hạn' },
    ],
  },
  {
    id: 'category',
    label: 'Danh Mục',
    type: 'select',
    options: [
      { value: 'Vật Tư Tiêu Hao', label: 'Vật Tư Tiêu Hao' },
      { value: 'Bảo Vệ', label: 'Bảo Vệ' },
      { value: 'Vệ Sinh', label: 'Vệ Sinh' },
    ],
  },
  {
    id: 'stockLevel',
    label: 'Mức Tồn Kho',
    type: 'select',
    options: [
      { value: 'low', label: 'Dưới Mức Tối Thiểu' },
      { value: 'normal', label: 'Bình Thường' },
      { value: 'high', label: 'Cao' },
    ],
  },
  {
    id: 'location',
    label: 'Vị Trí Kho',
    type: 'select',
    options: [
      { value: 'Kho A', label: 'Kho A' },
      { value: 'Kho B', label: 'Kho B' },
      { value: 'Kho C', label: 'Kho C' },
    ],
  },
  {
    id: 'expiryDate',
    label: 'Hạn Sử Dụng',
    type: 'daterange',
  },
]

export default function SuppliesPage() {
  const [importDialogOpen, setImportDialogOpen] = useState(false)
  const [exportDialogOpen, setExportDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterValues, setFilterValues] = useState<FilterValues>({})

  // Calculate supply statistics
  const stats = useMemo(() => {
    const now = new Date()
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
    
    let expiringCount = 0
    let expiredCount = 0
    let belowMinimumCount = 0

    mockSupplies.forEach(supply => {
      const expiryDate = new Date(supply.expiryDate)
      
      // Count expired items
      if (expiryDate < now) {
        expiredCount++
      }
      // Count items expiring within 30 days
      else if (expiryDate <= thirtyDaysFromNow) {
        expiringCount++
      }

      // Count items below minimum quantity
      if (supply.quantity < supply.minQuantity) {
        belowMinimumCount++
      }
    })

    return {
      expiring: expiringCount,
      expired: expiredCount,
      belowMinimum: belowMinimumCount,
    }
  }, [])

  // Filter supplies based on search and filters
  const filteredSupplies = useMemo(() => {
    return mockSupplies.filter(supply => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          supply.name.toLowerCase().includes(query) ||
          supply.sku.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Status filter
      if (filterValues.status && filterValues.status !== 'all') {
        if (supply.status !== filterValues.status) return false
      }

      // Category filter
      if (filterValues.category && filterValues.category !== 'all') {
        if (supply.category !== filterValues.category) return false
      }

      // Stock level filter
      if (filterValues.stockLevel && filterValues.stockLevel !== 'all') {
        const stockLevel = filterValues.stockLevel
        if (stockLevel === 'low' && supply.quantity >= supply.minQuantity) return false
        if (stockLevel === 'normal' && (supply.quantity < supply.minQuantity || supply.quantity > supply.minQuantity * 2)) return false
        if (stockLevel === 'high' && supply.quantity <= supply.minQuantity * 2) return false
      }

      // Location filter
      if (filterValues.location && filterValues.location !== 'all') {
        if (!supply.location.includes(filterValues.location as string)) return false
      }

      // Expiry date range filter
      if (filterValues.expiryDate) {
        const range = filterValues.expiryDate as { from?: Date; to?: Date }
        const expiryDate = new Date(supply.expiryDate)
        if (range.from && expiryDate < range.from) return false
        if (range.to && expiryDate > range.to) return false
      }

      return true
    })
  }, [searchQuery, filterValues])

  return (
    <>
    <ImportSuppliesDialog open={importDialogOpen} onOpenChange={setImportDialogOpen} />
    <ExportSuppliesDialog open={exportDialogOpen} onOpenChange={setExportDialogOpen} />
    <NewAppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Quản Lý Vật Tư & Kho</h1>
        <p className="text-muted-foreground">
          Quản lý vật tư y tế, tồn kho và nhập xuất hàng hóa
        </p>
            <p className="text-muted-foreground mt-2">
              Quản lý tồn kho vật tư tiêu hao và hàng dự trữ
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline"
              onClick={() => setExportDialogOpen(true)}
            >
              Xuất Kho
            </Button>
            <Button 
              className="flex items-center gap-2 bg-primary"
              onClick={() => setImportDialogOpen(true)}
            >
              <Plus className="w-4 h-4" />
              Nhập Kho
            </Button>
          </div>
        </div>

        {/* Warnings Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Sắp Hết Hạn</p>
                  <p className="text-2xl font-bold text-orange-600 mt-1">{stats.expiring} loại</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Hết Hạn</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">{stats.expired} loại</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Dưới Mức Tối Thiểu</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">{stats.belowMinimum} loại</p>
                </div>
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
                    placeholder="Tìm kiếm theo tên, SKU..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <FilterPanel
                  fields={suppliesFilterFields}
                  values={filterValues}
                  onChange={setFilterValues}
                  onReset={() => setFilterValues({})}
                />
              </div>
              <ActiveFilters
                fields={suppliesFilterFields}
                values={filterValues}
                onChange={setFilterValues}
              />
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>Danh Sách Vật Tư ({filteredSupplies.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tên Vật Tư</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead className="text-right">Tồn Kho</TableHead>
                    <TableHead className="text-right">Mức Tối Thiểu</TableHead>
                    <TableHead>Danh Mục</TableHead>
                    <TableHead>Hạn Sử Dụng</TableHead>
                    <TableHead>Trạng Thái</TableHead>
                    <TableHead className="text-right">Hành Động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSupplies.map((supply) => (
                    <TableRow key={supply.id}>
                      <TableCell className="font-medium">{supply.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {supply.sku}
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        {supply.quantity}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {supply.minQuantity}
                      </TableCell>
                      <TableCell>{supply.category}</TableCell>
                      <TableCell className="text-sm">{supply.expiryDate}</TableCell>
                      <TableCell>
                        <Badge
                          className={cn(
                            statusConfig[supply.status].color,
                            'font-medium'
                          )}
                          variant="secondary"
                        >
                          {statusConfig[supply.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => window.location.href = `/supplies/${supply.id}`}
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
