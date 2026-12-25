import { InvoiceA4 } from './InvoiceA4'
import { Receipt80 } from './Receipt80'

/** One bill in the chosen paper format. */
export const Bill = ({ format, ...props }) => (format === 'A4' ? <InvoiceA4 {...props} /> : <Receipt80 {...props} />)
