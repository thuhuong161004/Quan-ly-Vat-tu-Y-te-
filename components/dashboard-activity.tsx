import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, AlertCircle, Clock, Package } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Activity {
  id: string
  type: 'equipment' | 'supplies' | 'maintenance' | 'request'
  title: string
  description: string
  timestamp: string
  status: 'completed' | 'pending' | 'warning'
}

const activities: Activity[] = [
  {
    id: '1',
    type: 'equipment',
    title: 'Cập nhật thiết bị',
    description: 'Máy siêu âm B được đưa vào sử dụng',
    timestamp: '10 phút trước',
    status: 'completed',
  },
  {
    id: '2',
    type: 'maintenance',
    title: 'Bảo trì định kỳ',
    description: 'Máy X-quang cần bảo trì ngay',
    timestamp: '2 giờ trước',
    status: 'warning',
  },
  {
    id: '3',
    type: 'supplies',
    title: 'Nhập kho vật tư',
    description: 'Nhập 500 cuộn băng y tế',
    timestamp: '5 giờ trước',
    status: 'completed',
  },
  {
    id: '4',
    type: 'request',
    title: 'Yêu cầu đã duyệt',
    description: 'Yêu cầu thiết bị y tế được phê duyệt',
    timestamp: '1 ngày trước',
    status: 'pending',
  },
]

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    color: 'bg-green-50 text-green-700 dark:bg-green-950',
    badgeVariant: 'default' as const,
    badgeLabel: 'Hoàn thành',
  },
  pending: {
    icon: Clock,
    color: 'bg-blue-50 text-blue-700 dark:bg-blue-950',
    badgeVariant: 'secondary' as const,
    badgeLabel: 'Chờ xử lý',
  },
  warning: {
    icon: AlertCircle,
    color: 'bg-orange-50 text-orange-700 dark:bg-orange-950',
    badgeVariant: 'destructive' as const,
    badgeLabel: 'Cảnh báo',
  },
}

export function DashboardActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5" />
          Hoạt Động Gần Đây
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const config = statusConfig[activity.status]
            const StatusIcon = config.icon
            return (
              <div key={activity.id} className="flex gap-4 pb-4 border-b last:border-0">
                <div className={cn('p-2 rounded-lg h-fit', config.color)}>
                  <StatusIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-sm">{activity.title}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {activity.description}
                      </p>
                    </div>
                    <Badge variant={config.badgeVariant} className="shrink-0">
                      {config.badgeLabel}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
