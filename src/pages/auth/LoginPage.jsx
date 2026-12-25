import { Navigate } from 'react-router'
import { FormError } from '@/components/common/FormError'
import { TextField } from '@/components/common/fields'
import { PageLoader } from '@/components/common/PageLoader'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useSaveForm } from '@/hooks/useSaveForm'
import { loginSchema } from '@/schemas/authSchema'
import { AuthFrame } from './components/AuthFrame'

export function LoginPage() {
  const { status, message, login } = useAuth()
  const { form, submit, saving, formError } = useSaveForm({
    schema: loginSchema,
    values: { username: '', password: '' },
    onSave: login,
  })
  if (status === 'loading') return <PageLoader label="Opening Podii Motors" />
  if (status === 'in') return <Navigate to="/" replace />
  return (
    <AuthFrame title="Log in" description="Repairs, spare parts and bills in one place.">
      <form onSubmit={submit} noValidate className="grid gap-4">
        {message && !formError && (
          <p role="status" className="rounded-md bg-accent px-3 py-2 text-sm">
            {message}
          </p>
        )}
        <FormError message={formError} />
        <TextField form={form} name="username" label="Username" autoComplete="username" required autoFocus />
        <TextField form={form} name="password" label="Password" type="password" autoComplete="current-password" required />
        <Button type="submit" size="lg" disabled={saving}>
          {saving ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
    </AuthFrame>
  )
}
