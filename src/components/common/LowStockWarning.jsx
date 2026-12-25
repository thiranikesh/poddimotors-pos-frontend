import { TriangleAlert } from 'lucide-react'
import { quantityWithUnit } from '@/lib/format'

/** Shown after a part reaches its low-stock level. It never stops the work. */
export function LowStockWarning({ warnings }) {
  if (!warnings?.length) return null
  return (
    <div role="status" className="flex gap-2 rounded-lg bg-warning/12 px-3 py-2 text-sm text-warning">
      <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div>
        <p className="font-medium">Running low</p>
        {warnings.map((part) => (
          <p key={part.partId}>
            {part.partName}: {quantityWithUnit(part.remainingQty, part.unit)} left
          </p>
        ))}
      </div>
    </div>
  )
}
