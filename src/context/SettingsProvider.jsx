import { useMemo } from 'react'
import { getSettings } from '@/api/settingApi'
import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/PageLoader'
import { useLoad } from '@/hooks/useLoad'
import { SettingsContext } from './contexts'

/** Shop details for bills, and the Cashier discount limit. */
export function SettingsProvider({ children }) {
  const { data, error, reload, setData } = useLoad('settings', getSettings)
  const value = useMemo(() => ({ settings: data, setSettings: setData }), [data, setData])
  if (error && !data) return <ErrorState error={error} onRetry={reload} />
  if (!data) return <PageLoader />
  return <SettingsContext value={value}>{children}</SettingsContext>
}
