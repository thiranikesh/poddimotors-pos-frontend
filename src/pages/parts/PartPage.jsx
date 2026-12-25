import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router'
import { toast } from 'sonner'
import { getPart } from '@/api/partApi'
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
import { money, quantityWithUnit } from '@/lib/format'
import { PartDialog } from './components/PartDialog'

export function PartPage() {
  const { id } = useParams()
  const { isAdmin } = useAuth()
  const source = useLoad(`part:${id}`, () => getPart(id))
  const [editing, setEditing] = useState(false)
  const part = source.data
  if (source.error && !part) return <ErrorState error={source.error} onRetry={source.reload} />
  if (!part) return <PageLoader />
  return (
    <>
      <PageHeader title={part.name} description={part.partNo} back={{ to: '/parts', label: 'Spare parts' }} badge={!part.active && <ActiveBadge active={false} />}>
        {isAdmin && (
          <Button variant="outline" onClick={() => setEditing(true)}>
            <Pencil /> Edit
          </Button>
        )}
      </PageHeader>
      <Panel padded>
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
      {editing && (
        <PartDialog
          part={part}
          onSaved={() => {
            toast.success('Part saved.')
            setEditing(false)
            source.reload()
          }}
          onClose={() => setEditing(false)}
        />
      )}
    </>
  )
}
