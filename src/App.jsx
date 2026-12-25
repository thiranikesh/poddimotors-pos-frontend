import { BrowserRouter } from 'react-router'
import { Toaster } from '@/components/ui/sonner'
import { AuthProvider } from '@/context/AuthProvider'
import { PrintProvider } from '@/context/PrintProvider'
import { AppRoutes } from '@/routes/AppRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PrintProvider>
          <AppRoutes />
        </PrintProvider>
        <Toaster theme="light" position="bottom-right" richColors closeButton />
      </AuthProvider>
    </BrowserRouter>
  )
}
