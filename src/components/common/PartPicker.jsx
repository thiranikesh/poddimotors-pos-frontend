import { getParts } from '@/api/partApi'
import { money, quantityWithUnit } from '@/lib/format'
import { cn } from '@/lib/utils'
import { SearchPicker } from './SearchPicker'

const search = async (text) => (await getParts({ search: text, active: true, size: 10 })).items

const same = (a, b) => a?.toLowerCase() === b.toLowerCase()

export function PartPicker(props) {
  return (
    <SearchPicker
      name="part"
      label="Find a spare part"
      placeholder="Part name, part number or barcode"
      search={search}
      isExact={(part, text) => same(part.partNo, text) || same(part.barcode, text)}
      renderItem={(part) => (
        <span className="grid grid-cols-[1fr_auto] gap-x-3">
          <span className="font-medium">{part.name}</span>
          <span className="text-right font-medium">{money(part.sellingPrice)}</span>
          <span className="text-xs text-muted-foreground">
            {part.partNo}
            {part.brand && `, ${part.brand}`}
          </span>
          <span className={cn('text-right text-xs', Number(part.stockQty) <= 0 ? 'text-destructive' : part.lowStock ? 'text-warning' : 'text-muted-foreground')}>
            {Number(part.stockQty) <= 0 ? 'Out of stock' : `${quantityWithUnit(part.stockQty, part.unit)} in stock`}
          </span>
        </span>
      )}
      {...props}
    />
  )
}
