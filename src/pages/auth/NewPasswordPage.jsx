import { Navigate, useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { AuthFrame } from './components/AuthFrame'
import { PasswordForm } from './components/PasswordForm'

/** Shown at first login and after an Admin resets a password. */
export function NewPasswordPage() {
  const { status, user, logout } = useAuth()
  const navigate = useNavigate()
  if (status !== 'in' || !user.mustChangePassword) return <Navigate to="/" replace />
  return (
    <AuthFrame title="Choose a new password" description="Do this once before you start.">
      <PasswordForm onDone={() => navigate('/')} />
      <Button variant="ghost" className="mt-3 w-full" onClick={() => logout()}>
        Log out
      </Button>
    </AuthFrame>
  )
}
