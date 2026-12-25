import { Lock } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'

export function ForbiddenPage() {
  return (
    <EmptyState icon={Lock} title="Only an Admin can open this page">
      Ask an Admin if you need something from here.
    </EmptyState>
  )
}
