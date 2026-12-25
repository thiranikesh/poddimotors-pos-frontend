import { Outlet, useLocation } from 'react-router'
import { getLowStockCount } from '@/api/lowStockApi'
import { SettingsProvider } from '@/context/SettingsProvider'
import { useLoad } from '@/hooks/useLoad'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  // Counted again on each page change, so the number in the menu stays correct.
  const { pathname } = useLocation()
  const lowStock = useLoad(`low-stock-count:${pathname}`, getLowStockCount)
  return (
    <SettingsProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar badges={{ lowStock: lowStock.data }} />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl p-6">
            <Outlet context={{ onStockChanged: lowStock.reload }} />
          </div>
        </main>
      </div>
    </SettingsProvider>
  )
}
