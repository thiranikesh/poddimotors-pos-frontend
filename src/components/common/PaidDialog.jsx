import { CircleCheck, Printer } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { usePrintBill } from '@/hooks/usePrintBill'
import { useSettings } from '@/hooks/useSettings'
import { money } from '@/lib/format'
import { PRINT_FORMATS } from '@/lib/labels'
import { LowStockWarning } from './LowStockWarning'

/** Shown when a bill is paid and saved. */
export function PaidDialog({ invoice, warnings, note, closeLabel, onClose }) {
  const { settings } = useSettings()
  const printBill = usePrintBill()
  const [printed, setPrinted] = useState(false)
  const usual = settings.defaultPrintFormat
  const formats = [usual, ...Object.keys(PRINT_FORMATS).filter((format) => format !== usual)]
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md" onInteractOutside={(event) => event.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-heading text-2xl font-semibold">
            <CircleCheck className="size-6 text-success" aria-hidden /> {invoice.invoiceNo} is paid
          </DialogTitle>
          <DialogDescription>
            Total {money(invoice.total)}, cash received {money(invoice.cashReceived)}.
          </DialogDescription>
        </DialogHeader>
        {note && <p className="rounded-lg bg-warning/12 px-3 py-2 text-sm text-warning">{note}</p>}
        <div className="rounded-lg bg-ink px-4 py-3 text-white">
          <p className="text-sm text-zinc-300">Change to give</p>
          <p className="font-heading text-5xl font-bold text-brand">{money(invoice.changeGiven)}</p>
        </div>
        <LowStockWarning warnings={warnings} />
        <div className="grid grid-cols-2 gap-2">
          {formats.map((format, index) => (
            <Button
              key={format}
              size="lg"
              autoFocus={index === 0}
              variant={index === 0 ? 'default' : 'outline'}
              onClick={() => {
                printBill(invoice, format, printed)
                setPrinted(true)
              }}
            >
              <Printer /> {PRINT_FORMATS[format]}
            </Button>
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            {closeLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
