import { dateTime, money, quantity } from '@/lib/format'
import { customerName, discountText, hasDiscount, minus, partsOf, servicesOf } from './billText'

function Row({ label, value, className }) {
  return (
    <div className={`flex justify-between gap-2 ${className ?? ''}`}>
      <span>{label}</span>
      <span className="text-right whitespace-nowrap">{value}</span>
    </div>
  )
}

const Rule = () => <hr className="my-2 border-t border-dashed border-black" />

/** The 80mm paper has about 72mm that the printer can use. */
export function Receipt80({ invoice, settings, isCopy }) {
  const services = servicesOf(invoice)
  const parts = partsOf(invoice)
  return (
    <div className="px-[4mm] pt-[3mm] pb-[6mm] text-[12px] leading-snug">
      <header className="text-center">
        <p className="font-heading text-2xl leading-tight font-bold">{settings.shopName}</p>
        <p className="whitespace-pre-line">{settings.shopAddress}</p>
        <p>{settings.shopPhone}</p>
      </header>
      {(isCopy || invoice.status === 'VOID') && (
        <p className="mt-2 border-2 border-black py-0.5 text-center text-base font-bold">{invoice.status === 'VOID' ? 'VOID' : 'COPY'}</p>
      )}
      <Rule />
      <Row label="Bill" value={invoice.invoiceNo} className="font-bold" />
      <Row label="Date" value={dateTime(invoice.paidAt)} />
      <Row label="Cashier" value={invoice.cashierName} />
      <div className="flex justify-between gap-2">
        <span>Customer</span>
        <span className="text-right break-words">{customerName(invoice)}</span>
      </div>
      {invoice.vehicleRegistrationNo && <Row label="Three-wheeler" value={invoice.vehicleRegistrationNo} />}
      {invoice.jobNo && <Row label="Job" value={invoice.jobNo} />}
      <Rule />
      {services.map((item) => (
        <Row key={item.id} label={item.description} value={money(item.netTotal)} className="keep-together mb-1" />
      ))}
      {services.length > 0 && parts.length > 0 && <Rule />}
      {parts.map((item) => (
        <div key={item.id} className="keep-together mb-1">
          <p>{item.description}</p>
          <Row label={`${quantity(item.quantity)} x ${money(item.unitPrice)}`} value={money(item.lineTotal)} className="pl-2" />
          {hasDiscount(item) && <Row label={discountText(item)} value={minus(item.discountAmount)} className="pl-2" />}
        </div>
      ))}
      <Rule />
      <Row label="Subtotal" value={money(invoice.subtotal)} />
      <Row label="Total discount" value={minus(invoice.discountTotal)} />
      <Row label="TOTAL" value={money(invoice.total)} className="my-1 text-[17px] font-bold" />
      <Row label="Cash received" value={money(invoice.cashReceived)} />
      <Row label="Change" value={money(invoice.changeGiven)} />
      {settings.billFooter && (
        <>
          <Rule />
          <p className="text-center whitespace-pre-line">{settings.billFooter}</p>
        </>
      )}
    </div>
  )
}
