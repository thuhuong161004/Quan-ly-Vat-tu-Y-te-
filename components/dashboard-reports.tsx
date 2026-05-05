'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from 'recharts'
import {
  Download,
  TrendingUp,
  TrendingDown,
  Package,
  Boxes,
  Wrench,
  AlertTriangle,
  CheckCircle,
  Clock,
  Calendar,
  ArrowRight,
  FileText,
  BarChart3,
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

// Color constants
const COLORS = {
  active: '#22c55e',
  maintenance: '#f59e0b',
  damaged: '#ef4444',
  primary: '#0088FE',
  secondary: '#00C49F',
  warning: '#FFBB28',
  danger: '#FF8042',
}

// Mock data
const equipmentStatusData = [
  { name: 'Hoạt Động', value: 142, color: COLORS.active },
  { name: 'Bảo Trì', value: 8, color: COLORS.maintenance },
  { name: 'Hư Hỏng', value: 6, color: COLORS.damaged },
]

const weeklyRequestData = [
  { day: 'T2', requests: 12, approvals: 8 },
  { day: 'T3', requests: 18, approvals: 15 },
  { day: 'T4', requests: 15, approvals: 12 },
  { day: 'T5', requests: 22, approvals: 20 },
  { day: 'T6', requests: 28, approvals: 24 },
  { day: 'T7', requests: 8, approvals: 6 },
  { day: 'CN', requests: 5, approvals: 5 },
]

const monthlyTrendData = [
  { month: 'Tháng 9', equipment: 145, supplies: 3200, requests: 45 },
  { month: 'Tháng 10', equipment: 148, supplies: 3450, requests: 52 },
  { month: 'Tháng 11', equipment: 150, supplies: 3520, requests: 68 },
  { month: 'Tháng 12', equipment: 156, supplies: 3890, requests: 85 },
]

const suppliesAlertData = [
  { name: 'Bình Thường', value: 42, color: COLORS.active },
  { name: 'Cảnh Báo', value: 8, color: COLORS.maintenance },
  { name: 'Hết Hạn', value: 3, color: COLORS.damaged },
]

const recentActivities = [
  { type: 'maintenance', message: 'Bảo trì Máy Siêu Âm hoàn thành', time: '2 giờ trước', status: 'completed' },
  { type: 'request', message: 'Yêu cầu cấp phát #REQ-2024-045 được duyệt', time: '4 giờ trước', status: 'approved' },
  { type: 'alert', message: 'Khẩu Trang Y Tế sắp hết tồn kho', time: '5 giờ trước', status: 'warning' },
  { type: 'equipment', message: 'Máy X-Quang đã được đưa vào bảo trì', time: '6 giờ trước', status: 'pending' },
  { type: 'maintenance', message: 'Máy CT Scanner cần bảo trì khẩn cấp', time: '8 giờ trước', status: 'warning' },
  { type: 'request', message: 'Cấp phát Nước Rửa Tay được hoàn thành', time: '10 giờ trước', status: 'completed' },
]

const upcomingMaintenance = [
  { equipment: 'Máy Siêu Âm', date: '20/12', priority: 'medium' },
  { equipment: 'Máy CT Scanner', date: '22/12', priority: 'high' },
  { equipment: 'Máy MRI', date: '25/12', priority: 'high' },
]

const expiringItems = [
  { name: 'Dung Dịch Sát Khuẩn', daysLeft: 5, quantity: 200 },
  { name: 'Thuốc Gây Mê Propofol', daysLeft: 10, quantity: 50 },
  { name: 'Bông Gạc Vô Trùng', daysLeft: 15, quantity: 150 },
]

// Stat Card Component
function QuickStat({ 
  label, 
  value, 
  change, 
  changeType, 
  icon: Icon 
}: { 
  label: string
  value: string | number
  change?: string
  changeType?: 'up' | 'down'
  icon: React.ElementType
}) {
  return (
    <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
      <div className="p-2 bg-primary/10 rounded-lg">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">{value}</span>
          {change && (
            <span className={cn(
              "flex items-center text-xs",
              changeType === 'up' ? "text-green-600" : "text-red-600"
            )}>
              {changeType === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {change}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

// Custom Tooltip
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border rounded-lg shadow-lg p-2 text-sm">
        <p className="font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function DashboardReports() {
  return (
    <div className="space-y-6">
      {/* Report Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-2">
            <FileText className="w-5 h-5 text-primary" />
            Báo Cáo & Thống Kê Hệ Thống (UC-05)
          </h3>
          <p className="text-sm text-muted-foreground">
            Xem chi tiết các thống kê hoạt động, hiệu suất và cảnh báo của hệ thống quản lý
          </p>
        </div>
        <Button variant="outline" size="sm" asChild className="flex items-center gap-2">
          <Link href="/reports">
            <BarChart3 className="w-4 h-4" />
            Báo Cáo Chi Tiết
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickStat 
          label="Thiết Bị Hoạt Động" 
          value="142/156" 
          change="+3%" 
          changeType="up" 
          icon={Package} 
        />
        <QuickStat 
          label="Vật Tư Tồn Kho" 
          value="3,520" 
          change="+8%" 
          changeType="up" 
          icon={Boxes} 
        />
        <QuickStat 
          label="Bảo Trì Tháng Này" 
          value="18/22" 
          change="82%" 
          changeType="up" 
          icon={Wrench} 
        />
        <QuickStat 
          label="Yêu Cầu Chờ Xử Lý" 
          value="15" 
          change="-12%" 
          changeType="down" 
          icon={Clock} 
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Equipment Status - UC-05 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Trạng Thái Thiết Bị (UC-05)</CardTitle>
            <CardDescription>Phân bố thiết bị theo trạng thái hoạt động</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={equipmentStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {equipmentStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2 flex-wrap">
              {equipmentStatusData.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Requests - UC-05 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Yêu Cầu Trong Tuần (UC-05)</CardTitle>
            <CardDescription>Thống kê yêu cầu cấp phát mỗi ngày</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyRequestData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="requests" 
                    stroke={COLORS.primary} 
                    fill={COLORS.primary}
                    fillOpacity={0.3}
                    name="Yêu cầu"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center mt-2 text-sm text-muted-foreground">
              Tổng: <span className="font-bold text-foreground">108</span> yêu cầu tuần này
            </div>
          </CardContent>
        </Card>

        {/* Supplies Alert - UC-05 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Cảnh Báo Vật Tư (UC-05)</CardTitle>
            <CardDescription>Tình trạng vật tư trong tồn kho</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={suppliesAlertData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {suppliesAlertData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2 flex-wrap">
              {suppliesAlertData.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trend Chart - UC-05 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Xu Hướng Tháng (UC-05)</CardTitle>
          <CardDescription>So sánh thống kê tháng qua theo thiết bị, vật tư và yêu cầu</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="equipment" fill={COLORS.primary} name="Thiết Bị" />
                <Bar dataKey="supplies" fill={COLORS.secondary} name="Vật Tư (SL)" />
                <Bar dataKey="requests" fill={COLORS.warning} name="Yêu Cầu" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Alerts and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities - UC-05 */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-base">Hoạt Động Gần Đây (UC-05)</CardTitle>
              <CardDescription>Lịch sử 6 hoạt động mới nhất</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/reports">
                Xem tất cả
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg border border-muted/60 hover:bg-muted/50 transition-colors">
                  <div className={cn(
                    "p-2 rounded-full flex-shrink-0",
                    activity.status === 'completed' && "bg-green-100",
                    activity.status === 'approved' && "bg-blue-100",
                    activity.status === 'warning' && "bg-orange-100",
                    activity.status === 'pending' && "bg-gray-100",
                  )}>
                    {activity.type === 'maintenance' && <Wrench className="w-4 h-4 text-green-600" />}
                    {activity.type === 'request' && <CheckCircle className="w-4 h-4 text-blue-600" />}
                    {activity.type === 'alert' && <AlertTriangle className="w-4 h-4 text-orange-600" />}
                    {activity.type === 'equipment' && <Package className="w-4 h-4 text-gray-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                  <Badge variant={
                    activity.status === 'completed' ? 'default' :
                    activity.status === 'approved' ? 'secondary' :
                    activity.status === 'warning' ? 'destructive' : 'outline'
                  } className="flex-shrink-0">
                    {activity.status === 'completed' ? 'Hoàn' :
                     activity.status === 'approved' ? 'Đã duyệt' :
                     activity.status === 'warning' ? 'Cảnh báo' : 'Đang xử lý'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Alerts */}
        <div className="space-y-6">
          {/* Upcoming Maintenance - UC-05 */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <div>
                  <CardTitle className="text-base">Bảo Trì Sắp Tới (UC-05)</CardTitle>
                  <CardDescription>3 sự kiện sắp tới</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {upcomingMaintenance.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded border border-muted/60 hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="text-sm font-medium">{item.equipment}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                    <Badge variant={item.priority === 'high' ? 'destructive' : 'secondary'} className="text-xs">
                      {item.priority === 'high' ? 'Cao' : 'TB'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Expiring Items - UC-05 */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <div>
                  <CardTitle className="text-base">Sắp Hết Hạn (UC-05)</CardTitle>
                  <CardDescription>3 mục cảnh báo</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {expiringItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded border border-muted/60 hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">SL: {item.quantity}</p>
                    </div>
                    <Badge variant={item.daysLeft <= 7 ? 'destructive' : 'default'} className="text-xs">
                      {item.daysLeft} ngày
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 justify-center pt-4 border-t">
        <Button variant="outline" asChild className="flex items-center gap-2">
          <Link href="/reports">
            <FileText className="w-4 h-4" />
            Báo Cáo Chi Tiết
          </Link>
        </Button>
        <Button variant="outline" asChild className="flex items-center gap-2">
          <a href="#" onClick={(e) => { e.preventDefault(); window.print(); }}>
            <Download className="w-4 h-4" />
            Tải Xuống
          </a>
        </Button>
      </div>
    </div>
  )
}
