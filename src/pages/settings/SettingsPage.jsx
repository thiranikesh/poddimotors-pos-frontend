import { PageHeader } from '@/components/common/PageHeader'
import { ShopSettings } from './components/ShopSettings'

export function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Shop details, bills and discounts." />
      <ShopSettings />
    </>
  )
}
