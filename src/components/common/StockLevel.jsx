import { quantityWithUnit } from '@/lib/format'
import { StatusBadge } from './StatusBadge'

export function StockLevel({ part }) {
  return (
    <span className="inline-flex items-center gap-2">
      {Number(part.stockQty) <= 0 ? <StatusBadge tone="danger">Out of stock</StatusBadge> : part.lowStock && <StatusBadge tone="warning">Low</StatusBadge>}
      {quantityWithUnit(part.stockQty, part.unit)}
    </span>
  )
}
