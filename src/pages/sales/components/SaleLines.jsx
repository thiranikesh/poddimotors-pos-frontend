import { Trash2 } from 'lucide-react'
import { DiscountInput } from '@/components/common/DiscountInput'
import { LineInput } from '@/components/common/LineInput'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { money, quantityWithUnit } from '@/lib/format'

export function SaleLines({ form, fields, items, lines, onRemove }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="px-4">Part</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="w-28 text-right">Quantity</TableHead>
          <TableHead className="w-48">Discount</TableHead>
          <TableHead className="w-32 text-right">Total</TableHead>
          <TableHead className="w-12">
            <span className="sr-only">Remove</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {fields.map((field, index) => {
          const item = items[index] ?? field
          const line = lines[index]
          return (
            <TableRow key={field.id} className="align-top">
              <TableCell className="px-4 py-3 whitespace-normal">
                <span className="font-medium">{item.name}</span>
                <p className="text-xs text-muted-foreground">
                  {item.partNo}, {quantityWithUnit(item.stock, item.unit)} in stock
                </p>
                {line?.belowCost && <p className="text-xs font-medium text-warning">Warning: this is below the buying price.</p>}
              </TableCell>
              <TableCell className="py-4 text-right">{money(item.price)}</TableCell>
              <TableCell>
                <LineInput form={form} name={`items.${index}.quantity`} label={`Quantity of ${item.name}`} inputMode="decimal" />
              </TableCell>
              <TableCell>
                <DiscountInput form={form} name={`items.${index}`} label={`Discount on ${item.name}`} />
              </TableCell>
              <TableCell className="py-4 text-right font-medium">{money(line?.net ?? 0)}</TableCell>
              <TableCell>
                <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${item.name}`} onClick={() => onRemove(index)}>
                  <Trash2 />
                </Button>
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
