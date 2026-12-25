import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { PageHeader } from '@/components/common/PageHeader'
import { Panel } from '@/components/common/Panel'
import { PasswordForm } from './components/PasswordForm'

export function ChangePasswordPage() {
  const navigate = useNavigate()
  return (
    <>
      <PageHeader title="Change password" description="Other devices using your account are logged out." />
      <Panel padded className="max-w-md">
        <PasswordForm
          onDone={() => {
            toast.success('Your password is changed.')
            navigate('/')
          }}
        />
      </Panel>
    </>
  )
}
