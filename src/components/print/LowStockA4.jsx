import { dateTime, money, quantityWithUnit } from '@/lib/format'
import { ShopHeader } from './ShopHeader'

const cell = 'border-b border-neutral-400 py-1.5 pr-3 text-left align-top'

export function LowStockA4({ items, settings, printedAt, isAdmin }) {
  return (
    <div className="text-[12px]">
      <ShopHeader settings={settings}>
        <p className="font-heading text-2xl font-bold">Reorder list</p>
        <p>{dateTime(printedAt)}</p>
      </ShopHeader>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {['Part number', 'Part', 'In stock', 'Low-stock level', ...(isAdmin ? ['Last supplier', 'Last buying price'] : []), 'Order'].map((header) => (
              <th key={header} className={cell}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td className={cell}>{item.partNo}</td>
              <td className={cell}>{item.partName}</td>
              <td className={cell}>{quantityWithUnit(item.remainingQty, item.unit)}</td>
              <td className={cell}>{quantityWithUnit(item.lowStockLevel, item.unit)}</td>
              {isAdmin && (
                <>
                  <td className={cell}>
                    {item.lastSupplier ?? '-'} {item.lastSupplierPhone}
                  </td>
                  <td className={cell}>{money(item.lastBuyingPrice)}</td>
                </>
              )}
              <td className={cell}>
                <span className="inline-block w-16 border-b border-black">&nbsp;</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
