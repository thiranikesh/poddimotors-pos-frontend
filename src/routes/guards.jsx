import { Navigate, Outlet } from 'react-router'
import { PageLoader } from '@/components/common/PageLoader'
import { useAuth } from '@/hooks/useAuth'
import { ForbiddenPage } from '@/pages/errors/ForbiddenPage'

export function RequireLogin() {
  const { status, user } = useAuth()
  if (status === 'loading') return <PageLoader label="Opening Podii Motors" />
  if (status === 'out') return <Navigate to="/login" replace />
  if (user.mustChangePassword) return <Navigate to="/new-password" replace />
  return <Outlet />
}

export function RequireAdmin() {
  const { isAdmin } = useAuth()
  return isAdmin ? <Outlet /> : <ForbiddenPage />
}
