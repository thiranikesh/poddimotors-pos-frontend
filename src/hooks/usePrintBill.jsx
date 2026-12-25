import { Bill } from '@/components/print/Bill'
import { usePrint } from './usePrint'
import { useSettings } from './useSettings'

/** Returns printBill(invoice, format, isCopy). */
export function usePrintBill() {
  const print = usePrint()
  const { settings } = useSettings()
  return (invoice, format, isCopy) => print(<Bill format={format} invoice={invoice} settings={settings} isCopy={isCopy} />, format)
}
