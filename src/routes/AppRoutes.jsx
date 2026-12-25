import { Route, Routes } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { ChangePasswordPage } from '@/pages/auth/ChangePasswordPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { NewPasswordPage } from '@/pages/auth/NewPasswordPage'
import { CustomerPage } from '@/pages/customers/CustomerPage'
import { CustomersPage } from '@/pages/customers/CustomersPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { NotFoundPage } from '@/pages/errors/NotFoundPage'
import { PartPage } from '@/pages/parts/PartPage'
import { PartsPage } from '@/pages/parts/PartsPage'
import { ServicesPage } from '@/pages/services/ServicesPage'
import { SettingsPage } from '@/pages/settings/SettingsPage'
import { SuppliersPage } from '@/pages/suppliers/SuppliersPage'
import { UsersPage } from '@/pages/users/UsersPage'
import { RequireAdmin, RequireLogin } from './guards'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/new-password" element={<NewPasswordPage />} />
      <Route element={<RequireLogin />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/customers/:id" element={<CustomerPage />} />
          <Route path="/parts" element={<PartsPage />} />
          <Route path="/parts/:id" element={<PartPage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />
          <Route element={<RequireAdmin />}>
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/suppliers" element={<SuppliersPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
