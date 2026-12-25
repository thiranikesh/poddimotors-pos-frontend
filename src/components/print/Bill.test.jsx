import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Bill } from './Bill'

const settings = { shopName: 'Podii Motors', shopAddress: 'Main Street', shopPhone: '077 000 0000', shopLogo: '', billFooter: 'Thank you' }
const invoice = {
  invoiceNo: 'INV-000007',
  status: 'PAID',
  type: 'REPAIR',
  jobNo: 'JOB-000003',
  customerName: null,
  vehicleRegistrationNo: 'ABC-1234',
  vehicleMake: 'Bajaj',
  cashierName: 'Kasun',
  paidAt: '2026-12-26T09:00:00',
  subtotal: 4500,
  discountTotal: 300,
  total: 4200,
  cashReceived: 5000,
  changeGiven: 800,
  costTotal: 1777.77,
  profit: 2422.23,
  marginPercent: 57.67,
  items: [
    { id: 1, itemType: 'SERVICE', description: 'Full service', quantity: 1, unitPrice: 1500, discountAmount: 0, lineTotal: 1500, netTotal: 1500 },
    { id: 2, itemType: 'PART', partNo: 'BC-205', description: 'Brake cable', unit: 'PIECE', quantity: 2, unitPrice: 1500, unitCost: 888.88, discountType: 'PERCENT', discountValue: 10, discountAmount: 300, lineTotal: 3000, netTotal: 2700 },
  ],
}
const render = (props) => renderToStaticMarkup(<Bill invoice={invoice} settings={settings} {...props} />)

describe.each(['THERMAL_80MM', 'A4'])('%s bill', (format) => {
  it('shows what the customer needs', () => {
    const html = render({ format })
    for (const text of ['INV-000007', 'JOB-000003', 'ABC-1234', 'Walk-in customer', 'Kasun', 'Full service', 'Brake cable', 'Discount 10%', '-Rs. 300.00', 'Rs. 4,200.00', 'Rs. 800.00', 'Thank you']) {
      expect(html).toContain(text)
    }
  })

  it('never shows cost or profit', () => {
    const html = render({ format })
    for (const secret of ['1,777.77', '2,422.23', '57.67', '888.88']) expect(html).not.toContain(secret)
  })

  it('marks copies and void bills', () => {
    expect(render({ format })).not.toContain('COPY')
    expect(render({ format, isCopy: true })).toContain('COPY')
    expect(render({ format, isCopy: true, invoice: { ...invoice, status: 'VOID' } })).toContain('VOID')
  })
})

it('has a logo on A4 only', () => {
  expect(render({ format: 'A4' })).toContain('<img')
  expect(render({ format: 'THERMAL_80MM' })).not.toContain('<img')
})
