import { PageHeader } from '@/components/common/PageHeader'
import { BackupSettings } from './components/BackupSettings'
import { ShopSettings } from './components/ShopSettings'

export function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Shop details, bills, discounts and backup." />
      <div className="grid gap-5">
        <ShopSettings />
        <BackupSettings />
      </div>
    </>
  )
}
