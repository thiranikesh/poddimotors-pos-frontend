import { FormError } from '@/components/common/FormError'
import { TextField } from '@/components/common/fields'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useSaveForm } from '@/hooks/useSaveForm'
import { changePasswordSchema } from '@/schemas/authSchema'

const EMPTY = { currentPassword: '', newPassword: '', repeatPassword: '' }

export function PasswordForm({ onDone }) {
  const { changePassword } = useAuth()
  const { form, submit, saving, formError } = useSaveForm({
    schema: changePasswordSchema,
    values: EMPTY,
    onSave: async ({ currentPassword, newPassword }) => {
      await changePassword({ currentPassword, newPassword })
      onDone()
    },
  })
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <FormError message={formError} />
      <TextField form={form} name="currentPassword" label="Current password" type="password" autoComplete="current-password" required autoFocus />
      <TextField form={form} name="newPassword" label="New password" type="password" autoComplete="new-password" hint="At least 8 characters." required />
      <TextField form={form} name="repeatPassword" label="New password again" type="password" autoComplete="new-password" required />
      <Button type="submit" size="lg" disabled={saving}>
        {saving ? 'Saving…' : 'Save new password'}
      </Button>
    </form>
  )
}
