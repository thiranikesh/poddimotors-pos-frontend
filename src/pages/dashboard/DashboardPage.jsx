import { PageHeader } from '@/components/common/PageHeader'
import { useAuth } from '@/hooks/useAuth'
import { longDate, today } from '@/lib/format'

export function DashboardPage() {
  const { user } = useAuth()
  return <PageHeader title={`Hello, ${user.fullName}`} description={longDate(today())} />
}
