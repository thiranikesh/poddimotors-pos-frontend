import { dateTime, money, phone, quantity, quantityWithUnit } from '@/lib/format'
import { customerName, discountText, hasDiscount, minus, partsOf, servicesOf } from './billText'
import { ShopHeader } from './ShopHeader'

const cell = 'border-b border-neutral-400 py-1.5 align-top'

function Total({ label, value, strong }) {
  return (
    <div className={strong ? 'my-1 flex justify-between border-y-2 border-black py-1.5 text-lg font-bold' : 'flex justify-between py-0.5'}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

function Lines({ rows }) {
  return rows
    .filter(([, value]) => value)
    .map(([label, value]) => (
      <p key={label}>
        <span className="inline-block w-28 text-neutral-600">{label}</span>
        {value}
      </p>
    ))
}

export function InvoiceA4({ invoice, settings, isCopy }) {
  const services = servicesOf(invoice)
  const parts = partsOf(invoice)
  const isVoid = invoice.status === 'VOID'
  return (
    <div className="text-[12px] leading-normal">
      <ShopHeader settings={settings}>
        <p className="font-heading text-2xl font-bold">Invoice</p>
        <p className="text-sm font-bold">{invoice.invoiceNo}</p>
        <p>{dateTime(invoice.paidAt)}</p>
        <p>Cashier: {invoice.cashierName}</p>
        {(isCopy || isVoid) && <p className="mt-1 inline-block border-2 border-black px-3 text-base font-bold">{isVoid ? 'VOID' : 'COPY'}</p>}
      </ShopHeader>
      <section className="mb-5 grid grid-cols-2 gap-6">
        <div>
          <h2 className="mb-1 font-bold">Customer</h2>
          <p>{customerName(invoice)}</p>
          <p>{phone(invoice.customerPhone)}</p>
          <p className="whitespace-pre-line">{invoice.customerAddress}</p>
        </div>
        {invoice.jobNo && (
          <div>
            <h2 className="mb-1 font-bold">Repair</h2>
            <Lines
              rows={[
                ['Registration', invoice.vehicleRegistrationNo],
                ['Three-wheeler', [invoice.vehicleMake, invoice.vehicleModel].filter(Boolean).join(' ')],
                ['Meter reading', invoice.meterReading && `${quantity(invoice.meterReading)} km`],
                ['Job', invoice.jobNo],
              ]}
            />
          </div>
        )}
      </section>
      {services.length > 0 && (
        <table className="mb-5 w-full border-collapse">
          <thead>
            <tr>
              <th className={`${cell} text-left`}>Service</th>
              <th className={`${cell} text-right`}>Price</th>
            </tr>
          </thead>
          <tbody>
            {services.map((item) => (
              <tr key={item.id}>
                <td className={cell}>{item.description}</td>
                <td className={`${cell} text-right`}>{money(item.netTotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {parts.length > 0 && (
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={`${cell} text-left`}>Spare part</th>
              <th className={`${cell} text-right`}>Quantity</th>
              <th className={`${cell} text-right`}>Unit price</th>
              <th className={`${cell} text-right`}>Discount</th>
              <th className={`${cell} text-right`}>Total</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((item) => (
              <tr key={item.id}>
                <td className={cell}>
                  {item.description}
                  {item.partNo && <span className="block text-[11px] text-neutral-600">{item.partNo}</span>}
                </td>
                <td className={`${cell} text-right`}>{quantityWithUnit(item.quantity, item.unit)}</td>
                <td className={`${cell} text-right`}>{money(item.unitPrice)}</td>
                <td className={`${cell} text-right`}>
                  {hasDiscount(item) ? minus(item.discountAmount) : '-'}
                  {hasDiscount(item) && item.discountType === 'PERCENT' && <span className="block text-[11px] text-neutral-600">{discountText(item)}</span>}
                </td>
                <td className={`${cell} text-right`}>{money(item.netTotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <dl className="keep-together mt-4 ml-auto w-72">
        <Total label="Subtotal" value={money(invoice.subtotal)} />
        <Total label="Total discount" value={minus(invoice.discountTotal)} />
        <Total label="Total to pay" value={money(invoice.total)} strong />
        <Total label="Cash received" value={money(invoice.cashReceived)} />
        <Total label="Change" value={money(invoice.changeGiven)} />
      </dl>
      <div className="keep-together">
        <div className="mt-20 flex justify-between">
          {['Customer signature', 'Shop signature'].map((label) => (
            <p key={label} className="w-56 border-t border-black pt-1 text-center">
              {label}
            </p>
          ))}
        </div>
        <p className="mt-8 text-center whitespace-pre-line">{settings.billFooter}</p>
      </div>
    </div>
  )
}
