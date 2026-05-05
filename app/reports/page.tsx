'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { NewAppLayout } from '@/components/new-app-layout'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from 'recharts'
import {
  Download,
  FileText,
  TrendingUp,
  TrendingDown,
  Package,
  Boxes,
  Wrench,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Calendar,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Color palette for charts
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D']
const STATUS_COLORS = {
  active: '#22c55e',
  maintenance: '#f59e0b',
  damaged: '#ef4444',
  normal: '#22c55e',
  warning: '#f59e0b',
  expired: '#ef4444',
}

// Mock data for reports
const equipmentStatusData = [
  { name: 'Hoạt Động', value: 142, color: '#22c55e' },
  { name: 'Đang Bảo Trì', value: 8, color: '#f59e0b' },
  { name: 'Hư Hỏng', value: 6, color: '#ef4444' },
]

const equipmentByCategoryData = [
  { category: 'Chẩn Đoán', count: 45, value: 12500000000 },
  { category: 'Giám Sát', count: 38, value: 8200000000 },
  { category: 'Hỗ Trợ Sống', count: 25, value: 15800000000 },
  { category: 'Hô Hấp', count: 28, value: 6400000000 },
  { category: 'Lưu Trữ', count: 20, value: 2100000000 },
]

const monthlyMaintenanceData = [
  { month: 'T1', planned: 12, completed: 10, cost: 45000000 },
  { month: 'T2', planned: 15, completed: 14, cost: 52000000 },
  { month: 'T3', planned: 10, completed: 10, cost: 38000000 },
  { month: 'T4', planned: 18, completed: 15, cost: 65000000 },
  { month: 'T5', planned: 14, completed: 13, cost: 48000000 },
  { month: 'T6', planned: 20, completed: 18, cost: 72000000 },
  { month: 'T7', planned: 16, completed: 16, cost: 55000000 },
  { month: 'T8', planned: 22, completed: 20, cost: 78000000 },
  { month: 'T9', planned: 19, completed: 17, cost: 62000000 },
  { month: 'T10', planned: 25, completed: 22, cost: 85000000 },
  { month: 'T11', planned: 21, completed: 19, cost: 70000000 },
  { month: 'T12', planned: 28, completed: 24, cost: 92000000 },
]

const suppliesStatusData = [
  { name: 'Bình Thường', value: 42, color: '#22c55e' },
  { name: 'Cảnh Báo', value: 8, color: '#f59e0b' },
  { name: 'Hết Hạn', value: 3, color: '#ef4444' },
]

const suppliesByCategoryData = [
  { category: 'Vật Tư Tiêu Hao', inStock: 1250, minRequired: 800, value: 125000000 },
  { category: 'Bảo Vệ', inStock: 850, minRequired: 500, value: 85000000 },
  { category: 'Vệ Sinh', inStock: 420, minRequired: 300, value: 42000000 },
  { category: 'Dược Phẩm', inStock: 680, minRequired: 400, value: 340000000 },
  { category: 'Thiết Bị Nhỏ', inStock: 320, minRequired: 200, value: 160000000 },
]

const requestTrendData = [
  { month: 'T1', allocation: 25, repair: 12, total: 37 },
  { month: 'T2', allocation: 32, repair: 18, total: 50 },
  { month: 'T3', allocation: 28, repair: 15, total: 43 },
  { month: 'T4', allocation: 35, repair: 22, total: 57 },
  { month: 'T5', allocation: 42, repair: 19, total: 61 },
  { month: 'T6', allocation: 38, repair: 25, total: 63 },
  { month: 'T7', allocation: 45, repair: 20, total: 65 },
  { month: 'T8', allocation: 50, repair: 28, total: 78 },
  { month: 'T9', allocation: 48, repair: 24, total: 72 },
  { month: 'T10', allocation: 55, repair: 30, total: 85 },
  { month: 'T11', allocation: 52, repair: 26, total: 78 },
  { month: 'T12', allocation: 60, repair: 32, total: 92 },
]

const requestStatusData = [
  { name: 'Chờ Xử Lý', value: 15, color: '#3b82f6' },
  { name: 'Đã Duyệt', value: 28, color: '#22c55e' },
  { name: 'Hoàn Thành', value: 145, color: '#8b5cf6' },
  { name: 'Từ Chối', value: 12, color: '#ef4444' },
]

const departmentRequestData = [
  { department: 'Phòng Khám Tim Mạch', requests: 45, approved: 40, avgProcessTime: 2.5 },
  { department: 'Phòng Cấp Cứu', requests: 62, approved: 58, avgProcessTime: 1.2 },
  { department: 'Phòng Hồi Sức', requests: 38, approved: 35, avgProcessTime: 1.8 },
  { department: 'Phòng Xét Nghiệm', requests: 28, approved: 25, avgProcessTime: 3.2 },
  { department: 'Phòng Phẫu Thuật', requests: 52, approved: 48, avgProcessTime: 2.0 },
]

const topEquipmentByUsage = [
  { name: 'Máy Siêu Âm GE Logiq E10', usage: 98, department: 'Phòng Khám Tim Mạch', status: 'active' },
  { name: 'Máy Theo Dõi Philips IntelliVue', usage: 95, department: 'Phòng Hồi Sức', status: 'active' },
  { name: 'Máy Điện Tim Mindray', usage: 92, department: 'Phòng Cấp Cứu', status: 'active' },
  { name: 'Máy X-Quang Siemens', usage: 88, department: 'Phòng Chẩn Đoán', status: 'maintenance' },
  { name: 'Máy Thở ResMed', usage: 85, department: 'Phòng ICU', status: 'active' },
]

const upcomingMaintenance = [
  { equipment: 'Máy Siêu Âm', date: '2024-12-20', technician: 'Kỹ Sư Trần', priority: 'medium' },
  { equipment: 'Máy CT Scanner', date: '2024-12-22', technician: 'Kỹ Sư Lê', priority: 'high' },
  { equipment: 'Máy MRI', date: '2024-12-25', technician: 'Kỹ Sư Phạm', priority: 'high' },
  { equipment: 'Máy X-Quang', date: '2024-12-28', technician: 'Kỹ Sư Nguyễn', priority: 'low' },
]

const expiringSupplies = [
  { name: 'Dung Dịch Sát Khuẩn', quantity: 200, expiryDate: '2024-12-10', daysLeft: 5 },
  { name: 'Thuốc Gây Mê Propofol', quantity: 50, expiryDate: '2024-12-15', daysLeft: 10 },
  { name: 'Bông Gạc Vô Trùng Lô A', quantity: 150, expiryDate: '2024-12-20', daysLeft: 15 },
  { name: 'Khẩu Trang N95', quantity: 300, expiryDate: '2024-12-25', daysLeft: 20 },
]

// Stat Card Component
function StatCard({ 
  title, 
  value, 
  change, 
  changeType, 
  icon: Icon, 
  description 
}: { 
  title: string
  value: string | number
  change?: string
  changeType?: 'increase' | 'decrease' | 'neutral'
  icon: React.ElementType
  description?: string
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
            {change && (
              <div className={cn(
                "flex items-center gap-1 text-sm",
                changeType === 'increase' && "text-green-600",
                changeType === 'decrease' && "text-red-600",
                changeType === 'neutral' && "text-muted-foreground"
              )}>
                {changeType === 'increase' && <TrendingUp className="w-4 h-4" />}
                {changeType === 'decrease' && <TrendingDown className="w-4 h-4" />}
                <span>{change}</span>
              </div>
            )}
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
          <div className="p-3 bg-primary/10 rounded-lg">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Custom Tooltip for Charts
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border rounded-lg shadow-lg p-3">
        <p className="font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {typeof entry.value === 'number' && entry.value > 1000000 
              ? `${(entry.value / 1000000).toFixed(1)}M VND` 
              : entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function ReportsPage() {
  const router = useRouter()
  const { isLoading, isAuthenticated } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState('year')
  const [activeTab, setActiveTab] = useState('overview')

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading || !isAuthenticated) {
    return null
  }

  const handleExportReport = (reportType: string, format: string) => {
    alert(`Xuất báo cáo ${reportType} dạng ${format} thành công!`)
  }

  const formatCurrency = (value: number) => {
    if (value >= 1000000000) {
      return `${(value / 1000000000).toFixed(1)} tỷ`
    }
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(0)} triệu`
    }
    return value.toLocaleString('vi-VN')
  }

  return (
    <NewAppLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Báo Cáo & Thống Kê Hệ Thống</h1>
        <p className="text-muted-foreground mt-2">
          Xem chi tiết thống kê hoạt động, hiệu suất và các chỉ số quan trọng
        </p>
            <p className="text-muted-foreground">Tổng quan và phân tích dữ liệu hệ thống</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Chọn kỳ báo cáo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Tuần này</SelectItem>
                <SelectItem value="month">Tháng này</SelectItem>
                <SelectItem value="quarter">Quý này</SelectItem>
                <SelectItem value="year">Năm nay</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Xuất Báo Cáo
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Tổng Quan
            </TabsTrigger>
            <TabsTrigger value="equipment" className="gap-2">
              <Package className="w-4 h-4" />
              Thiết Bị
            </TabsTrigger>
            <TabsTrigger value="supplies" className="gap-2">
              <Boxes className="w-4 h-4" />
              Vật Tư
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="gap-2">
              <Wrench className="w-4 h-4" />
              Bảo Trì
            </TabsTrigger>
            <TabsTrigger value="requests" className="gap-2">
              <FileText className="w-4 h-4" />
              Yêu Cầu
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Tổng Thiết Bị"
                value={156}
                change="+12 thiết bị mới"
                changeType="increase"
                icon={Package}
                description="so với cùng kỳ năm trước"
              />
              <StatCard
                title="Tổng Vật Tư"
                value="3,520"
                change="+8.5%"
                changeType="increase"
                icon={Boxes}
                description="tồn kho hiện tại"
              />
              <StatCard
                title="Chi Phí Bảo Trì"
                value="762M"
                change="-5.2%"
                changeType="decrease"
                icon={DollarSign}
                description="VND trong năm"
              />
              <StatCard
                title="Yêu Cầu Xử Lý"
                value={200}
                change="92% hoàn thành"
                changeType="neutral"
                icon={CheckCircle}
                description="trong tháng này"
              />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Equipment Status Pie Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Trạng Thái Thiết Bị</CardTitle>
                  <CardDescription>Phân bổ theo trạng thái hoạt động</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={equipmentStatusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {equipmentStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Request Trend Line Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Xu Hướng Yêu Cầu</CardTitle>
                  <CardDescription>Số lượng yêu cầu theo tháng</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={requestTrendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Area 
                          type="monotone" 
                          dataKey="allocation" 
                          stackId="1"
                          stroke="#0088FE" 
                          fill="#0088FE" 
                          fillOpacity={0.6}
                          name="Cấp Phát"
                        />
                        <Area 
                          type="monotone" 
                          dataKey="repair" 
                          stackId="1"
                          stroke="#FF8042" 
                          fill="#FF8042" 
                          fillOpacity={0.6}
                          name="Sửa Chữa"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alert Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Upcoming Maintenance */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Lịch Bảo Trì Sắp Tới</CardTitle>
                    <CardDescription>Các thiết bị cần bảo trì trong 30 ngày</CardDescription>
                  </div>
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingMaintenance.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">{item.equipment}</p>
                          <p className="text-sm text-muted-foreground">{item.technician}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">{item.date}</p>
                          <Badge variant={
                            item.priority === 'high' ? 'destructive' : 
                            item.priority === 'medium' ? 'default' : 'secondary'
                          }>
                            {item.priority === 'high' ? 'Cao' : item.priority === 'medium' ? 'TB' : 'Thấp'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Expiring Supplies */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Vật Tư Sắp Hết Hạn</CardTitle>
                    <CardDescription>Cảnh báo hạn sử dụng trong 30 ngày</CardDescription>
                  </div>
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {expiringSupplies.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">SL: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">{item.expiryDate}</p>
                          <Badge variant={item.daysLeft <= 7 ? 'destructive' : 'default'}>
                            Còn {item.daysLeft} ngày
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Equipment Tab */}
          <TabsContent value="equipment" className="space-y-6">
            {/* Equipment Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard title="Tổng Thiết Bị" value={156} icon={Package} />
              <StatCard title="Hoạt Động" value={142} change="91%" changeType="increase" icon={CheckCircle} />
              <StatCard title="Đang Bảo Trì" value={8} icon={Wrench} />
              <StatCard title="Hư Hỏng" value={6} icon={AlertTriangle} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Equipment by Category */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Thiết Bị Theo Danh Mục</CardTitle>
                    <CardDescription>Số lượng và giá trị theo phân loại</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleExportReport('Thiết Bị', 'Excel')}>
                    <Download className="w-4 h-4 mr-2" />
                    Xuất
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={equipmentByCategoryData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis dataKey="category" type="category" width={100} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Bar dataKey="count" fill="#0088FE" name="Số Lượng" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Equipment Value by Category */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Giá Trị Thiết Bị</CardTitle>
                  <CardDescription>Tổng giá trị theo danh mục (VND)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={equipmentByCategoryData}
                          cx="50%"
                          cy="50%"
                          outerRadius={120}
                          dataKey="value"
                          label={({ category, value }) => `${category}: ${formatCurrency(value)}`}
                        >
                          {equipmentByCategoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value: number) => formatCurrency(value)}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Equipment by Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thiết Bị Sử Dụng Nhiều Nhất</CardTitle>
                <CardDescription>Top 5 thiết bị theo tỷ lệ sử dụng</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tên Thiết Bị</TableHead>
                      <TableHead>Khoa/Phòng</TableHead>
                      <TableHead>Tỷ Lệ Sử Dụng</TableHead>
                      <TableHead>Trạng Thái</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topEquipmentByUsage.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>{item.department}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-full bg-muted rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${item.usage}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{item.usage}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={item.status === 'active' ? 'default' : 'secondary'}>
                            {item.status === 'active' ? 'Hoạt Động' : 'Bảo Trì'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Supplies Tab */}
          <TabsContent value="supplies" className="space-y-6">
            {/* Supplies Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard title="Tổng Mục Vật Tư" value={53} icon={Boxes} />
              <StatCard title="Tồn Kho Tốt" value={42} change="79%" changeType="increase" icon={CheckCircle} />
              <StatCard title="Cảnh Báo Hạn" value={8} icon={Clock} />
              <StatCard title="Đã Hết Hạn" value={3} icon={AlertTriangle} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Supplies Status */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Trạng Thái Vật Tư</CardTitle>
                    <CardDescription>Phân bổ theo trạng thái hạn sử dụng</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleExportReport('Vật Tư', 'Excel')}>
                    <Download className="w-4 h-4 mr-2" />
                    Xuất
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={suppliesStatusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {suppliesStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Supplies by Category */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tồn Kho Theo Danh Mục</CardTitle>
                  <CardDescription>So sánh tồn kho và mức tối thiểu</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={suppliesByCategoryData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Bar dataKey="inStock" fill="#0088FE" name="Tồn Kho" />
                        <Bar dataKey="minRequired" fill="#FF8042" name="Mức Tối Thiểu" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Supplies Value Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Giá Trị Tồn Kho Chi Tiết</CardTitle>
                <CardDescription>Tổng giá trị vật tư theo danh mục</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Danh Mục</TableHead>
                      <TableHead className="text-right">Số Lượng Tồn</TableHead>
                      <TableHead className="text-right">Mức Tối Thiểu</TableHead>
                      <TableHead className="text-right">Tỷ Lệ</TableHead>
                      <TableHead className="text-right">Giá Trị (VND)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {suppliesByCategoryData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.category}</TableCell>
                        <TableCell className="text-right">{item.inStock.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{item.minRequired.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={item.inStock >= item.minRequired ? 'default' : 'destructive'}>
                            {((item.inStock / item.minRequired) * 100).toFixed(0)}%
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">{formatCurrency(item.value)}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-muted/50">
                      <TableCell className="font-bold">Tổng Cộng</TableCell>
                      <TableCell className="text-right font-bold">
                        {suppliesByCategoryData.reduce((sum, item) => sum + item.inStock, 0).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        {suppliesByCategoryData.reduce((sum, item) => sum + item.minRequired, 0).toLocaleString()}
                      </TableCell>
                      <TableCell></TableCell>
                      <TableCell className="text-right font-bold">
                        {formatCurrency(suppliesByCategoryData.reduce((sum, item) => sum + item.value, 0))}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Maintenance Tab */}
          <TabsContent value="maintenance" className="space-y-6">
            {/* Maintenance Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard title="Tổng Lịch Bảo Trì" value={220} icon={Wrench} />
              <StatCard title="Hoàn Thành" value={183} change="83%" changeType="increase" icon={CheckCircle} />
              <StatCard title="Đang Thực Hiện" value={12} icon={Activity} />
              <StatCard title="Chi Phí Năm" value="762M" icon={DollarSign} description="VND" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Monthly Maintenance */}
              <Card className="lg:col-span-2">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Bảo Trì Theo Tháng</CardTitle>
                    <CardDescription>So sánh kế hoạch và thực hiện</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleExportReport('Bảo Trì', 'PDF')}>
                    <Download className="w-4 h-4 mr-2" />
                    Xuất PDF
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={monthlyMaintenanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis yAxisId="left" orientation="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Bar yAxisId="left" dataKey="planned" fill="#0088FE" name="Kế Hoạch" />
                        <Bar yAxisId="left" dataKey="completed" fill="#00C49F" name="Hoàn Thành" />
                        <Line 
                          yAxisId="right" 
                          type="monotone" 
                          dataKey="cost" 
                          stroke="#FF8042" 
                          name="Chi Phí (VND)"
                          strokeWidth={2}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Maintenance Cost Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Phân Tích Chi Phí Bảo Trì</CardTitle>
                <CardDescription>Chi tiết chi phí theo tháng trong năm</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tháng</TableHead>
                      <TableHead className="text-right">Kế Hoạch</TableHead>
                      <TableHead className="text-right">Hoàn Thành</TableHead>
                      <TableHead className="text-right">Tỷ Lệ</TableHead>
                      <TableHead className="text-right">Chi Phí (VND)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {monthlyMaintenanceData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">Tháng {index + 1}</TableCell>
                        <TableCell className="text-right">{item.planned}</TableCell>
                        <TableCell className="text-right">{item.completed}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={item.completed >= item.planned ? 'default' : 'secondary'}>
                            {((item.completed / item.planned) * 100).toFixed(0)}%
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">{formatCurrency(item.cost)}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-muted/50">
                      <TableCell className="font-bold">Tổng Cộng</TableCell>
                      <TableCell className="text-right font-bold">
                        {monthlyMaintenanceData.reduce((sum, item) => sum + item.planned, 0)}
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        {monthlyMaintenanceData.reduce((sum, item) => sum + item.completed, 0)}
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        <Badge variant="default">
                          {((monthlyMaintenanceData.reduce((sum, item) => sum + item.completed, 0) / 
                            monthlyMaintenanceData.reduce((sum, item) => sum + item.planned, 0)) * 100).toFixed(0)}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        {formatCurrency(monthlyMaintenanceData.reduce((sum, item) => sum + item.cost, 0))}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            {/* Request Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard title="Tổng Yêu Cầu" value={200} icon={FileText} />
              <StatCard title="Chờ Xử Lý" value={15} icon={Clock} />
              <StatCard title="Đã Hoàn Thành" value={145} change="72.5%" changeType="increase" icon={CheckCircle} />
              <StatCard title="Thời Gian TB" value="2.1" icon={Activity} description="ngày xử lý" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Request Status */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Trạng Thái Yêu Cầu</CardTitle>
                    <CardDescription>Phân bổ theo trạng thái xử lý</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleExportReport('Yêu Cầu', 'CSV')}>
                    <Download className="w-4 h-4 mr-2" />
                    Xuất CSV
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={requestStatusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {requestStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Request Trend */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Xu Hướng Yêu Cầu Theo Tháng</CardTitle>
                  <CardDescription>So sánh cấp phát và sửa chữa</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={requestTrendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Line type="monotone" dataKey="allocation" stroke="#0088FE" name="Cấp Phát" strokeWidth={2} />
                        <Line type="monotone" dataKey="repair" stroke="#FF8042" name="Sửa Chữa" strokeWidth={2} />
                        <Line type="monotone" dataKey="total" stroke="#00C49F" name="Tổng" strokeWidth={2} strokeDasharray="5 5" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Department Request Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Yêu Cầu Theo Khoa/Phòng</CardTitle>
                <CardDescription>Phân tích yêu cầu và thời gian xử lý theo bộ phận</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Khoa/Phòng</TableHead>
                      <TableHead className="text-right">Tổng Yêu Cầu</TableHead>
                      <TableHead className="text-right">Được Duyệt</TableHead>
                      <TableHead className="text-right">Tỷ Lệ Duyệt</TableHead>
                      <TableHead className="text-right">TG Xử Lý TB (ngày)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {departmentRequestData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.department}</TableCell>
                        <TableCell className="text-right">{item.requests}</TableCell>
                        <TableCell className="text-right">{item.approved}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={item.approved / item.requests >= 0.9 ? 'default' : 'secondary'}>
                            {((item.approved / item.requests) * 100).toFixed(0)}%
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={cn(
                            "font-medium",
                            item.avgProcessTime <= 2 ? "text-green-600" : 
                            item.avgProcessTime <= 3 ? "text-orange-600" : "text-red-600"
                          )}>
                            {item.avgProcessTime}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </NewAppLayout>
  )
}
