import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { toast } from 'sonner'
import { getPurchase, voidPurchase } from '@/api/purchaseApi'
import { DataTable } from '@/components/common/DataTable'
import { Details } from '@/components/common/Details'
import { ErrorState } from '@/components/common/ErrorState'
import { PageHeader } from '@/components/common/PageHeader'
import { PageLoader } from '@/components/common/PageLoader'
import { Panel } from '@/components/common/Panel'
import { ReasonDialog } from '@/components/common/ReasonDialog'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { useLoad } from '@/hooks/useLoad'
import { useStockChanged } from '@/hooks/useStockChanged'
import { dateTime, money, quantityWithUnit } from '@/lib/format'

const COLUMNS = [
  {
    header: 'Part',
    cell: (i) => (
      <Link to={`/parts/${i.partId}`} className="font-medium underline-offset-4 hover:underline">
        {i.partName}
      </Link>
    ),
  },
  { header: 'Part number', cell: (i) => i.partNo },
  { header: 'Quantity', align: 'right', cell: (i) => quantityWithUnit(i.quantity, i.unit) },
  { header: 'Buying price', align: 'right', cell: (i) => money(i.unitCost) },
  { header: 'Total', align: 'right', cell: (i) => money(i.lineTotal) },
]

export function PurchasePage() {
  const { id } = useParams()
  const source = useLoad(`purchase:${id}`, () => getPurchase(id))
  const stockChanged = useStockChanged()
  const [voiding, setVoiding] = useState(false)
  const purchase = source.data
  if (source.error && !purchase) return <ErrorState error={source.error} onRetry={source.reload} />
  if (!purchase) return <PageLoader />
  const isVoid = purchase.status === 'VOID'
  return (
    <>
      <PageHeader title={purchase.purchaseNo} back={{ to: '/purchases', label: 'Purchases' }} badge={isVoid && <StatusBadge tone="danger">Void</StatusBadge>}>
        {!isVoid && (
          <Button variant="destructive" onClick={() => setVoiding(true)}>
            Void purchase
          </Button>
        )}
      </PageHeader>
      <div className="grid gap-5">
        <Panel padded>
          <Details
            className="grid-cols-2 lg:grid-cols-4"
            items={[
              ['Supplier', purchase.supplierName],
              ['Date', purchase.purchaseDate],
              ['Supplier bill number', purchase.supplierBillNo],
              ['Total', money(purchase.total)],
              ['Saved by', purchase.userName],
              ['Saved at', dateTime(purchase.createdAt)],
              ...(isVoid ? [['Reason for voiding', purchase.voidReason]] : []),
            ]}
          />
        </Panel>
        <Panel title="Parts">
          <DataTable source={source} rows={purchase.items} columns={COLUMNS} />
        </Panel>
      </div>
      {voiding && (
        <ReasonDialog
          title={`Void ${purchase.purchaseNo}?`}
          description="The parts leave stock again. This works only if none of them was sold, used or changed since."
          submitLabel="Void purchase"
          onConfirm={async (reason) => {
            source.setData(await voidPurchase(id, reason))
            stockChanged()
            toast.success('Purchase voided.')
            setVoiding(false)
          }}
          onClose={() => setVoiding(false)}
        />
      )}
    </>
  )
}
