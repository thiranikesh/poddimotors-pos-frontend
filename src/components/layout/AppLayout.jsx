import { Outlet } from 'react-router'
import { SettingsProvider } from '@/context/SettingsProvider'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  return (
    <SettingsProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar badges={{}} />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </SettingsProvider>
  )
}
