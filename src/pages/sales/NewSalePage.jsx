import { zodResolver } from '@hookform/resolvers/zod'
import { ShoppingCart } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFieldArray, useForm, useWatch } from 'react-hook-form'
import { getPart } from '@/api/partApi'
import { createSale } from '@/api/saleApi'
import { EmptyState } from '@/components/common/EmptyState'
import { FormError } from '@/components/common/FormError'
import { PageHeader } from '@/components/common/PageHeader'
import { PaidDialog } from '@/components/common/PaidDialog'
import { Panel } from '@/components/common/Panel'
import { PartPicker } from '@/components/common/PartPicker'
import { PaymentDialog } from '@/components/common/PaymentDialog'
import { Button } from '@/components/ui/button'
import { useDiscountLimit } from '@/hooks/useDiscountLimit'
import { useStockChanged } from '@/hooks/useStockChanged'
import { addMoney, isNumber, partLine, subtractMoney, toNumber } from '@/lib/bill'
import { money } from '@/lib/format'
import { saleSchema } from '@/schemas/saleSchema'
import { SaleCustomer } from './components/SaleCustomer'
import { SaleLines } from './components/SaleLines'

/** The price, stock and cost can change while the sale is open, so they come from the part. */
const fromPart = (part) => ({
  name: part.name,
  partNo: part.partNo,
  unit: part.unit,
  price: Number(part.sellingPrice),
  stock: Number(part.stockQty),
  cost: part.averageCost,
})

function Sale({ onFinished }) {
  const limit = useDiscountLimit()
  const schema = useMemo(() => saleSchema(limit), [limit])
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { items: [] } })
  const { fields, append, remove } = useFieldArray({ control: form.control, name: 'items' })
  const items = useWatch({ control: form.control, name: 'items' })
  const [customer, setCustomer] = useState(null)
  const [payment, setPayment] = useState(null)
  const [notice, setNotice] = useState(null)
  const [requestId] = useState(() => crypto.randomUUID())
  const searchBox = useRef(null)
  const payButton = useRef(null)

  const lines = items.map(partLine)
  const total = addMoney(lines.map((line) => line.net))

  // Shortcuts for work without the mouse
  useEffect(() => {
    const onKey = (event) => {
      if (document.querySelector('[role=dialog]')) return
      if (event.key === 'F2') searchBox.current?.focus()
      else if (event.key === 'F9') payButton.current?.click()
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const addPart = (part) => {
    setNotice(null)
    const index = items.findIndex((item) => item.partId === part.id)
    if (index < 0) {
      append({ partId: part.id, ...fromPart(part), quantity: '1', discountType: 'AMOUNT', discountValue: '' }, { shouldFocus: false })
      form.clearErrors('items')
      return
    }
    // Scanning the same part again adds one more.
    const { quantity } = items[index]
    form.setValue(`items.${index}`, { ...items[index], ...fromPart(part), quantity: String(isNumber(quantity) ? toNumber(quantity) + 1 : 1) })
    form.trigger(`items.${index}.quantity`)
  }

  const refreshParts = async () => {
    const parts = await Promise.all(form.getValues('items').map((item) => getPart(item.partId)))
    parts.forEach((part, index) => form.setValue(`items.${index}`, { ...form.getValues(`items.${index}`), ...fromPart(part) }))
    form.trigger('items')
  }

  const openPayment = form.handleSubmit((data) => {
    setNotice(null)
    setPayment({ data, total })
  })

  const pay = async (cashReceived) => {
    try {
      const result = await createSale({
        requestId,
        customerId: customer?.id ?? null,
        items: payment.data.items.map(({ partId, quantity, discountType, discountValue }) => ({
          partId,
          quantity,
          discountType: discountValue ? discountType : null,
          discountValue: discountValue || null,
        })),
        expectedTotal: payment.total,
        cashReceived,
      })
      onFinished({ ...result, expectedTotal: payment.total })
    } catch (error) {
      if (error.status === 0) {
        throw Object.assign(error, { message: 'No answer from the system. Press the button again: the sale is saved only once.' })
      }
      if (error.code !== 'INSUFFICIENT_STOCK' && error.code !== 'TOTAL_CHANGED') throw error
      setPayment(null)
      setNotice(error.message)
      await refreshParts()
    }
  }

  const listError = form.formState.errors.items?.message ?? form.formState.errors.items?.root?.message
  const discount = addMoney(lines.map((line) => line.discount))

  return (
    <form
      noValidate
      onSubmit={openPayment}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' || event.target.tagName !== 'INPUT') return
        // Enter in a table row returns to the search box, ready for the next part.
        event.preventDefault()
        if (event.target.name?.startsWith('items.')) searchBox.current?.focus()
      }}
      className="grid items-start gap-5 lg:grid-cols-[1fr_19rem]"
    >
      <Panel className="overflow-visible">
        <div className="grid gap-2 border-b p-4">
          <PartPicker onPick={addPart} inputRef={searchBox} autoFocus large />
          <FormError message={notice ?? listError} />
        </div>
        {fields.length === 0 ? (
          <EmptyState icon={ShoppingCart} title="No parts yet">
            Scan a barcode, or type a part name or number.
          </EmptyState>
        ) : (
          <SaleLines form={form} fields={fields} items={items} lines={lines} onRemove={remove} />
        )}
      </Panel>
      <div className="grid gap-5 lg:sticky lg:top-0">
        <Panel className="border-ink bg-ink text-white" padded>
          <dl className="grid gap-1 text-sm text-zinc-300">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{money(addMoney(lines.map((line) => line.total)))}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Discount</dt>
              <dd>{money(subtractMoney(0, discount))}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-zinc-300">Total to pay</p>
          <p className="mb-4 font-heading text-4xl font-bold text-brand" aria-live="polite">
            {money(total)}
          </p>
          <Button ref={payButton} type="submit" size="lg" className="w-full" disabled={fields.length === 0}>
            Take payment
          </Button>
        </Panel>
        <SaleCustomer customer={customer} onChange={setCustomer} />
        <p className="text-xs text-muted-foreground">
          <kbd className="rounded border bg-card px-1">F2</kbd> Find a part <kbd className="ml-3 rounded border bg-card px-1">F9</kbd> Take payment
        </p>
      </div>
      {payment && <PaymentDialog total={payment.total} onPay={pay} onClose={() => setPayment(null)} />}
    </form>
  )
}

export function NewSalePage() {
  const [saleNumber, setSaleNumber] = useState(0)
  const [paid, setPaid] = useState(null)
  const stockChanged = useStockChanged()
  const finish = (result) => {
    stockChanged()
    setPaid(result)
    // A new key starts an empty sale.
    setSaleNumber((number) => number + 1)
  }
  return (
    <>
      <PageHeader title="New sale" />
      <Sale key={`${saleNumber}:${Boolean(paid)}`} onFinished={finish} />
      {paid && (
        <PaidDialog
          invoice={paid.invoice}
          warnings={paid.lowStockWarnings}
          note={
            subtractMoney(paid.invoice.total, paid.expectedTotal) === 0
              ? undefined
              : 'This sale was already saved before the last change. Check the bill, and make a new sale for anything missing.'
          }
          closeLabel="New sale"
          onClose={() => setPaid(null)}
        />
      )}
    </>
  )
}
