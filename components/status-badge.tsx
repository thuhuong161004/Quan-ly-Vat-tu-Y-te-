import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type StatusType = 'success' | 'warning' | 'danger' | 'info' | 'pending'

interface StatusBadgeProps {
  status: StatusType
  label: string
  size?: 'sm' | 'md'
}

const statusConfig: Record<
  StatusType,
  { bg: string; text: string; icon: string }
> = {
  success: {
    bg: 'bg-green-100',
    text: 'text-green-800 dark:text-green-200',
    icon: '✓',
  },
  warning: {
    bg: 'bg-orange-100',
    text: 'text-orange-800 dark:text-orange-200',
    icon: '!',
  },
  danger: {
    bg: 'bg-red-100',
    text: 'text-red-800 dark:text-red-200',
    icon: '✕',
  },
  info: {
    bg: 'bg-blue-100',
    text: 'text-blue-800 dark:text-blue-200',
    icon: 'ℹ',
  },
  pending: {
    bg: 'bg-purple-100',
    text: 'text-purple-800 dark:text-purple-200',
    icon: '○',
  },
}

export function StatusBadge({
  status,
  label,
  size = 'md',
}: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <Badge
      className={cn(
        'font-medium',
        config.bg,
        config.text,
        size === 'sm' && 'text-xs px-2 py-1'
      )}
      variant="secondary"
    >
      {label}
    </Badge>
  )
}
