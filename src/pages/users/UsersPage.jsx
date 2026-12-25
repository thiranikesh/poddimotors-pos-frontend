import { Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { createUser, getUsers, resetPassword, updateUser } from '@/api/userApi'
import { ActiveBadge } from '@/components/common/ActiveBadge'
import { DataTable } from '@/components/common/DataTable'
import { SelectField, TextField } from '@/components/common/fields'
import { FormDialog } from '@/components/common/FormDialog'
import { PageHeader } from '@/components/common/PageHeader'
import { Panel } from '@/components/common/Panel'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { useLoad } from '@/hooks/useLoad'
import { ROLES } from '@/lib/labels'
import { resetPasswordSchema, userCreateSchema, userUpdateSchema } from '@/schemas/userSchema'

export function UsersPage() {
  const users = useLoad('users', getUsers)
  const [dialog, setDialog] = useState(null)
  const close = () => setDialog(null)
  const done = (message) => {
    toast.success(message)
    close()
    users.reload()
  }
  const { user } = dialog ?? {}

  const columns = [
    { header: 'Name', cell: (u) => <span className="font-medium">{u.fullName}</span> },
    { header: 'Username', cell: (u) => u.username },
    { header: 'Role', cell: (u) => ROLES[u.role] },
    {
      header: 'Status',
      cell: (u) => (
        <span className="flex gap-1">
          <ActiveBadge active={u.active} />
          {u.locked && <StatusBadge tone="danger">Locked</StatusBadge>}
          {u.mustChangePassword && <StatusBadge tone="warning">Must change password</StatusBadge>}
        </span>
      ),
    },
    {
      header: 'Actions',
      hideHeader: true,
      align: 'right',
      cell: (u) => (
        <span className="inline-flex gap-1">
          <Button variant="outline" size="sm" onClick={() => setDialog({ type: 'edit', user: u })}>
            Edit
          </Button>
          <Button variant="outline" size="sm" onClick={() => setDialog({ type: 'reset', user: u })}>
            Reset password
          </Button>
        </span>
      ),
    },
  ]

  return (
    <>
      <PageHeader title="Users" description="People who can log in to this system.">
        <Button onClick={() => setDialog({ type: 'new' })}>
          <Plus /> Add user
        </Button>
      </PageHeader>
      <Panel>
        <DataTable source={users} columns={columns} empty={{ title: 'No users yet' }} />
      </Panel>

      {dialog?.type === 'new' && (
        <FormDialog
          title="Add user"
          description="The user must choose a new password at first login."
          schema={userCreateSchema}
          values={{ fullName: '', username: '', role: 'CASHIER', password: '' }}
          onSave={async (data) => {
            await createUser(data)
            done('User added.')
          }}
          onClose={close}
        >
          {(form) => (
            <>
              <TextField form={form} name="fullName" label="Full name" hint="Printed on bills as the cashier." required autoFocus />
              <TextField form={form} name="username" label="Username" autoComplete="off" required />
              <SelectField form={form} name="role" label="Role" options={ROLES} required />
              <TextField form={form} name="password" label="First password" type="password" autoComplete="new-password" hint="At least 8 characters." required />
            </>
          )}
        </FormDialog>
      )}
      {dialog?.type === 'edit' && (
        <FormDialog
          title={`Edit ${user.username}`}
          schema={userUpdateSchema}
          values={{ fullName: user.fullName, role: user.role, active: String(user.active) }}
          onSave={async (data) => {
            await updateUser(user.id, data)
            done('User saved.')
          }}
          onClose={close}
        >
          {(form) => (
            <>
              <TextField form={form} name="fullName" label="Full name" required autoFocus />
              <SelectField form={form} name="role" label="Role" options={ROLES} required />
              <SelectField form={form} name="active" label="Status" options={{ true: 'Active', false: 'Not active' }} hint="A user who is not active is logged out at once." required />
            </>
          )}
        </FormDialog>
      )}
      {dialog?.type === 'reset' && (
        <FormDialog
          title={`Reset password for ${user.username}`}
          description="The user is logged out and must choose a new password at the next login. This also unlocks the account."
          schema={resetPasswordSchema}
          values={{ newPassword: '' }}
          submitLabel="Reset password"
          onSave={async (data) => {
            await resetPassword(user.id, data.newPassword)
            done('Password reset.')
          }}
          onClose={close}
        >
          {(form) => <TextField form={form} name="newPassword" label="New password" type="password" autoComplete="new-password" required autoFocus />}
        </FormDialog>
      )}
    </>
  )
}
