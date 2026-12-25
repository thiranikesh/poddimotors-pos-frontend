import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const TONES = {
  neutral: 'bg-secondary text-secondary-foreground',
  brand: 'bg-brand text-ink',
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/12 text-warning',
  danger: 'bg-destructive/10 text-destructive',
  dark: 'bg-ink text-white',
}

export function StatusBadge({ tone = 'neutral', children }) {
  return <Badge className={cn('font-medium', TONES[tone])}>{children}</Badge>
}
