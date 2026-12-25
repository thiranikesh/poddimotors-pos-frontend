import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router'
import { expect, it } from 'vitest'
import { AuthContext } from '@/context/contexts'
import { RequireAdmin } from './guards'

const open = (isAdmin) =>
  renderToStaticMarkup(
    <AuthContext value={{ isAdmin }}>
      <MemoryRouter>
        <Routes>
          <Route element={<RequireAdmin />}>
            <Route index element={<p>Profit</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext>,
  )

it('shows Admin pages to an Admin only', () => {
  expect(open(true)).toContain('Profit')
  expect(open(false)).not.toContain('Profit')
})
