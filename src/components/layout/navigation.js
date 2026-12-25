import { BarChart3, ClipboardList, LayoutDashboard, PackageMinus, Package, Receipt, Settings, ShoppingCart, Truck, UserCog, Users, Wrench, Store } from 'lucide-react'

/** Admin-only items are hidden from Cashiers. The backend makes the real permission check. */
export const NAVIGATION = [
  {
    title: 'Counter',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/sales/new', label: 'New sale', icon: ShoppingCart },
      { to: '/jobs', label: 'Repair jobs', icon: ClipboardList },
      { to: '/invoices', label: 'Bills', icon: Receipt },
      { to: '/customers', label: 'Customers', icon: Users },
    ],
  },
  {
    title: 'Stock',
    items: [
      { to: '/parts', label: 'Spare parts', icon: Package },
      { to: '/low-stock', label: 'Low stock', icon: PackageMinus, badge: 'lowStock' },
      { to: '/purchases', label: 'Purchases', icon: Truck, admin: true },
      { to: '/suppliers', label: 'Suppliers', icon: Store, admin: true },
    ],
  },
  {
    title: 'Manage',
    items: [
      { to: '/reports', label: 'Reports', icon: BarChart3, admin: true },
      { to: '/services', label: 'Services', icon: Wrench, admin: true },
      { to: '/users', label: 'Users', icon: UserCog, admin: true },
      { to: '/settings', label: 'Settings', icon: Settings, admin: true },
    ],
  },
]
