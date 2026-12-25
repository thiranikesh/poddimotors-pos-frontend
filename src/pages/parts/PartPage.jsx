import { PackagePlus, Pencil } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router'
import { toast } from 'sonner'
import { getMovements, getPart } from '@/api/partApi'
import { ActiveBadge } from '@/components/common/ActiveBadge'
import { Details } from '@/components/common/Details'
import { ErrorState } from '@/components/common/ErrorState'
import { PageHeader } from '@/components/common/PageHeader'
import { PageLoader } from '@/components/common/PageLoader'
import { Panel } from '@/components/common/Panel'
import { StockLevel } from '@/components/common/StockLevel'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useLoad } from '@/hooks/useLoad'
import { useStockChanged } from '@/hooks/useStockChanged'
import { money, quantityWithUnit } from '@/lib/format'
import { PartDialog } from './components/PartDialog'
import { AdjustStockDialog, OpeningStockDialog } from './components/StockDialog'
import { StockHistory } from './components/StockHistory'

export function PartPage() {
  const { id } = useParams()
  const { isAdmin } = useAuth()
  const source = useLoad(`part:${id}`, () => getPart(id))
  const stockChanged = useStockChanged()
  const [page, setPage] = useState(0)
  const history = useLoad(`movements:${id}:${page}`, () => getMovements(id, { page, size: 10 }))
  const [dialog, setDialog] = useState(null)
  const part = source.data
  if (source.error && !part) return <ErrorState error={source.error} onRetry={source.reload} />
  if (!part) return <PageLoader />
  const close = () => setDialog(null)
  const saved = (message) => () => {
    toast.success(message)
    close()
    source.reload()
    history.reload()
    stockChanged()
  }
  const isNew = history.data?.totalItems === 0

  return (
    <>
      <PageHeader title={part.name} description={part.partNo} back={{ to: '/parts', label: 'Spare parts' }} badge={!part.active && <ActiveBadge active={false} />}>
        {isAdmin && (
          <>
            <Button variant="outline" onClick={() => setDialog('edit')}>
              <Pencil /> Edit
            </Button>
            {history.data && (
              <Button variant={isNew ? 'default' : 'outline'} onClick={() => setDialog(isNew ? 'opening' : 'adjust')}>
                <PackagePlus /> {isNew ? 'Add opening stock' : 'Adjust stock'}
              </Button>
            )}
          </>
        )}
      </PageHeader>
      <Panel padded className="mb-5">
        <Details
          className="grid-cols-2 lg:grid-cols-4"
          items={[
            ['Stock', <StockLevel key="stock" part={part} />],
            ['Selling price', money(part.sellingPrice)],
            ...(isAdmin
              ? [
                  ['Average cost', money(part.averageCost)],
                  ['Stock value at cost', money(part.stockValue)],
                ]
              : []),
            ['Low-stock level', quantityWithUnit(part.lowStockLevel, part.unit)],
            ['Shelf location', part.location],
            ['Barcode', part.barcode],
            ['Category', part.category],
            ['Brand', part.brand],
          ]}
        />
      </Panel>
      <StockHistory source={history} onPage={setPage} />
      {dialog === 'edit' && <PartDialog part={part} onSaved={saved('Part saved.')} onClose={close} />}
      {dialog === 'opening' && <OpeningStockDialog part={part} onSaved={saved('Opening stock added.')} onClose={close} />}
      {dialog === 'adjust' && <AdjustStockDialog part={part} onSaved={saved('Stock adjusted.')} onClose={close} />}
    </>
  )
}
