import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Wrench, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EquipmentDetailCardProps {
  name: string
  serialNumber: string
  category: string
  location: string
  status: 'active' | 'maintenance' | 'damaged'
  lastMaintenance: string
  nextMaintenance: string
  condition: 'excellent' | 'good' | 'fair' | 'poor'
}

export function EquipmentDetailCard({
  name,
  serialNumber,
  category,
  location,
  status,
  lastMaintenance,
  nextMaintenance,
  condition,
}: EquipmentDetailCardProps) {
  const statusConfig = {
    active: { label: 'Hoạt Động', color: 'bg-green-100 text-green-800' },
    maintenance: { label: 'Đang Bảo Trì', color: 'bg-orange-100 text-orange-800' },
    damaged: { label: 'Hư Hỏng', color: 'bg-red-100 text-red-800' },
  }

  const conditionConfig = {
    excellent: { label: 'Xuất Sắc', color: 'text-green-600' },
    good: { label: 'Tốt', color: 'text-green-600' },
    fair: { label: 'Trung Bình', color: 'text-orange-600' },
    poor: { label: 'Yếu', color: 'text-red-600' },
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>{name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{serialNumber}</p>
          </div>
          <Badge className={cn(statusConfig[status].color, 'font-medium')}>
            {statusConfig[status].label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">DANH MỤC</p>
            <p className="font-medium">{category}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">TÌNH TRẠNG</p>
            <p className={cn('font-medium', conditionConfig[condition].color)}>
              {conditionConfig[condition].label}
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-primary mt-1" />
          <div>
            <p className="text-xs text-muted-foreground mb-1">VỊ TRÍ</p>
            <p className="font-medium">{location}</p>
          </div>
        </div>

        {/* Maintenance Info */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary mt-1" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">BẢO TRÌ CUỐI CÙNG</p>
              <p className="font-medium">{lastMaintenance}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Wrench className="w-5 h-5 text-orange-600 mt-1" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">BẢO TRÌ TIẾP THEO</p>
              <p className="font-medium text-orange-600">{nextMaintenance}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="default" className="flex-1">
            Lên Lịch Bảo Trì
          </Button>
          <Button variant="outline" className="flex-1">
            Xem Lịch Sử
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
