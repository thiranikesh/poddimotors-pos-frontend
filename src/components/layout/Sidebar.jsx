import { KeyRound, LogOut } from 'lucide-react'
import { NavLink } from 'react-router'
import logo from '@/assets/logo.png'
import { useAuth } from '@/hooks/useAuth'
import { ROLES } from '@/lib/labels'
import { cn } from '@/lib/utils'
import { NAVIGATION } from './navigation'

const itemClass =
  'relative flex h-9 items-center gap-2.5 rounded-md px-3 text-sm outline-none transition-colors hover:bg-sidebar-accent hover:text-white focus-visible:ring-2 focus-visible:ring-sidebar-ring'

export function Sidebar({ badges }) {
  const { user, isAdmin, logout } = useAuth()
  return (
    <aside className="flex h-screen w-56 shrink-0 flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2.5 px-3 pt-3 pb-2">
        <img src={logo} alt="" className="size-12" />
        <p className="font-heading text-2xl leading-none font-bold italic">
          <span className="text-brand">Podii</span> <span className="text-white">Motors</span>
        </p>
      </div>
      <div className="stripes mx-3 h-1.5 w-24" aria-hidden />
      <nav aria-label="Main menu" className="flex-1 overflow-y-auto px-2 py-2">
        {NAVIGATION.map((group) => {
          const items = group.items.filter((item) => isAdmin || !item.admin)
          if (items.length === 0) return null
          return (
            <div key={group.title} className="mb-2">
              <p className="px-3 py-1 text-xs text-zinc-400">{group.title}</p>
              {items.map(({ to, label, icon: Icon, badge }) => (
                <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => cn(itemClass, isActive && 'bg-brand font-semibold text-ink hover:bg-brand hover:text-ink')}>
                  <Icon className="size-4" aria-hidden />
                  {label}
                  {badges[badge] > 0 && (
                    <span className="ml-auto rounded-full bg-brand-amber px-1.5 text-xs font-semibold text-ink">
                      {badges[badge]}
                      <span className="sr-only"> parts</span>
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          )
        })}
      </nav>
      <div className="border-t border-sidebar-border p-2">
        <div className="flex items-center gap-1 px-1">
          <div className="min-w-0 flex-1 px-2">
            <p className="truncate text-sm text-white">{user.fullName}</p>
            <p className="text-xs text-zinc-400">{ROLES[user.role]}</p>
          </div>
          <NavLink to="/change-password" aria-label="Change password" title="Change password" className={cn(itemClass, 'px-2')}>
            <KeyRound className="size-4" />
          </NavLink>
          <button type="button" aria-label="Log out" title="Log out" onClick={() => logout()} className={cn(itemClass, 'px-2')}>
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
