import { Printer } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { toast } from 'sonner'
import { getInvoice, voidInvoice } from '@/api/invoiceApi'
import { DataTable } from '@/components/common/DataTable'
import { Details } from '@/components/common/Details'
import { ErrorState } from '@/components/common/ErrorState'
import { InvoiceStatus } from '@/components/common/InvoiceStatus'
import { PageHeader } from '@/components/common/PageHeader'
import { PageLoader } from '@/components/common/PageLoader'
import { Panel } from '@/components/common/Panel'
import { ReasonDialog } from '@/components/common/ReasonDialog'
import { TotalsList } from '@/components/common/TotalsList'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useLoad } from '@/hooks/useLoad'
import { usePrintBill } from '@/hooks/usePrintBill'
import { useStockChanged } from '@/hooks/useStockChanged'
import { discountLabel } from '@/lib/bill'
import { dateTime, money, percent, phone, quantity, quantityWithUnit } from '@/lib/format'
import { INVOICE_TYPES, PRINT_FORMATS } from '@/lib/labels'

const COLUMNS = [
  {
    header: 'Item',
    cell: (i) => (
      <>
        <span className="font-medium">{i.description}</span>
        <p className="text-xs text-muted-foreground">{i.itemType === 'SERVICE' ? 'Service' : i.partNo}</p>
      </>
    ),
  },
  { header: 'Quantity', align: 'right', cell: (i) => (i.itemType === 'SERVICE' ? '-' : quantityWithUnit(i.quantity, i.unit)) },
  { header: 'Price', align: 'right', cell: (i) => money(i.unitPrice) },
  { header: 'Discount', align: 'right', cell: discountLabel },
  { header: 'Total', align: 'right', cell: (i) => money(i.netTotal) },
]

export function InvoicePage() {
  const { id } = useParams()
  const { isAdmin } = useAuth()
  const source = useLoad(`invoice:${id}`, () => getInvoice(id))
  const printBill = usePrintBill()
  const stockChanged = useStockChanged()
  const [voiding, setVoiding] = useState(false)
  const invoice = source.data
  if (source.error && !invoice) return <ErrorState error={source.error} onRetry={source.reload} />
  if (!invoice) return <PageLoader />
  const isVoid = invoice.status === 'VOID'
  const isRepair = invoice.type === 'REPAIR'
  return (
    <>
      <PageHeader title={invoice.invoiceNo} description={INVOICE_TYPES[invoice.type]} back={{ to: '/invoices', label: 'Bills' }} badge={<InvoiceStatus status={invoice.status} />}>
        {isAdmin && !isVoid && (
          <Button variant="destructive" onClick={() => setVoiding(true)}>
            Void bill
          </Button>
        )}
        {Object.entries(PRINT_FORMATS).map(([format, label]) => (
          <Button key={format} variant="outline" onClick={() => printBill(invoice, format, true)}>
            <Printer /> {label}
          </Button>
        ))}
      </PageHeader>
      <div className="grid gap-5">
        {isVoid && (
          <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
            Voided by {invoice.voidedByName} on {dateTime(invoice.voidedAt)}. Reason: {invoice.voidReason}
          </p>
        )}
        <Panel padded>
          <Details
            className="grid-cols-2 lg:grid-cols-4"
            items={[
              ['Customer', invoice.customerId ? <Link key="customer" to={`/customers/${invoice.customerId}`} className="underline underline-offset-4">{invoice.customerName}</Link> : 'Walk-in customer'],
              ...(invoice.customerId ? [['Phone', phone(invoice.customerPhone)]] : []),
              ['Paid at', dateTime(invoice.paidAt)],
              ['Cashier', invoice.cashierName],
              ...(isRepair
                ? [
                    ['Job', <Link key="job" to={`/jobs/${invoice.jobId}`} className="underline underline-offset-4">{invoice.jobNo}</Link>],
                    ['Three-wheeler', [invoice.vehicleRegistrationNo, invoice.vehicleMake, invoice.vehicleModel].filter(Boolean).join(' ')],
                    ['Meter reading', invoice.meterReading && `${quantity(invoice.meterReading)} km`],
                  ]
                : []),
            ]}
          />
        </Panel>
        <Panel title="Items">
          <DataTable source={source} rows={invoice.items} columns={COLUMNS} />
          <div className="flex flex-wrap justify-between gap-6 border-t p-4">
            {isAdmin ? (
              <TotalsList
                title="Admin only, not printed"
                rows={[
                  ['Cost of parts', money(invoice.costTotal)],
                  ['Profit', money(invoice.profit)],
                  ['Margin', percent(invoice.marginPercent)],
                ]}
              />
            ) : (
              <span />
            )}
            <TotalsList
              rows={[
                ['Subtotal', money(invoice.subtotal)],
                ['Total discount', money(-invoice.discountTotal)],
                ['Total', money(invoice.total), true],
                ['Cash received', money(invoice.cashReceived)],
                ['Change', money(invoice.changeGiven)],
              ]}
            />
          </div>
        </Panel>
      </div>
      {voiding && (
        <ReasonDialog
          title={`Void ${invoice.invoiceNo}?`}
          description={
            isRepair
              ? 'The bill is removed from the reports. The job returns to Completed, and its parts stay on the job.'
              : 'The bill is removed from the reports, and all its parts return to stock.'
          }
          submitLabel="Void bill"
          onConfirm={async (reason) => {
            source.setData(await voidInvoice(id, reason))
            stockChanged()
            toast.success(`${invoice.invoiceNo} is void.`)
            setVoiding(false)
          }}
          onClose={() => setVoiding(false)}
        />
      )}
    </>
  )
}
