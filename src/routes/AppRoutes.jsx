import { Route, Routes } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { ChangePasswordPage } from '@/pages/auth/ChangePasswordPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { NewPasswordPage } from '@/pages/auth/NewPasswordPage'
import { CustomerPage } from '@/pages/customers/CustomerPage'
import { CustomersPage } from '@/pages/customers/CustomersPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { NotFoundPage } from '@/pages/errors/NotFoundPage'
import { InvoicePage } from '@/pages/invoices/InvoicePage'
import { InvoicesPage } from '@/pages/invoices/InvoicesPage'
import { JobPage } from '@/pages/jobs/JobPage'
import { JobsPage } from '@/pages/jobs/JobsPage'
import { NewJobPage } from '@/pages/jobs/NewJobPage'
import { LowStockPage } from '@/pages/low-stock/LowStockPage'
import { PartPage } from '@/pages/parts/PartPage'
import { PartsPage } from '@/pages/parts/PartsPage'
import { NewPurchasePage } from '@/pages/purchases/NewPurchasePage'
import { PurchasePage } from '@/pages/purchases/PurchasePage'
import { PurchasesPage } from '@/pages/purchases/PurchasesPage'
import { ReportsPage } from '@/pages/reports/ReportsPage'
import { NewSalePage } from '@/pages/sales/NewSalePage'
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
          <Route path="/sales/new" element={<NewSalePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/new" element={<NewJobPage />} />
          <Route path="/jobs/:id" element={<JobPage />} />
          <Route path="/invoices" element={<InvoicesPage />} />
          <Route path="/invoices/:id" element={<InvoicePage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/customers/:id" element={<CustomerPage />} />
          <Route path="/parts" element={<PartsPage />} />
          <Route path="/parts/:id" element={<PartPage />} />
          <Route path="/low-stock" element={<LowStockPage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />
          <Route element={<RequireAdmin />}>
            <Route path="/purchases" element={<PurchasesPage />} />
            <Route path="/purchases/new" element={<NewPurchasePage />} />
            <Route path="/purchases/:id" element={<PurchasePage />} />
            <Route path="/reports" element={<ReportsPage />} />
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
