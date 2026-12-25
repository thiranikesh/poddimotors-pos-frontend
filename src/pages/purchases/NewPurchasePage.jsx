import { Trash2 } from 'lucide-react'
import { useFieldArray, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { createPurchase } from '@/api/purchaseApi'
import { getSuppliers } from '@/api/supplierApi'
import { SelectField, TextField } from '@/components/common/fields'
import { FormError } from '@/components/common/FormError'
import { LineInput } from '@/components/common/LineInput'
import { PageHeader } from '@/components/common/PageHeader'
import { Panel } from '@/components/common/Panel'
import { PartPicker } from '@/components/common/PartPicker'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useLoad } from '@/hooks/useLoad'
import { useSaveForm } from '@/hooks/useSaveForm'
import { addMoney, lineTotal, toNumber } from '@/lib/bill'
import { money, today } from '@/lib/format'
import { UNITS } from '@/lib/labels'
import { purchaseSchema } from '@/schemas/stockSchema'

export function NewPurchasePage() {
  const navigate = useNavigate()
  const suppliers = useLoad('suppliers', getSuppliers)
  const { form, submit, saving, formError } = useSaveForm({
    schema: purchaseSchema,
    values: { supplierId: '', purchaseDate: today(), supplierBillNo: '', items: [] },
    onSave: async ({ items, supplierId, ...data }) => {
      const purchase = await createPurchase({
        ...data,
        supplierId: Number(supplierId),
        items: items.map(({ partId, quantity, unitCost }) => ({ partId, quantity, unitCost })),
      })
      toast.success(`${purchase.purchaseNo} saved. The stock is updated.`)
      navigate(`/purchases/${purchase.id}`)
    },
  })
  const lines = useFieldArray({ control: form.control, name: 'items' })
  const items = useWatch({ control: form.control, name: 'items' })
  const totals = items.map((item) => lineTotal(toNumber(item.quantity), toNumber(item.unitCost)))
  const itemsError = form.formState.errors.items?.message ?? form.formState.errors.items?.root?.message

  const addPart = (part) => {
    const index = items.findIndex((item) => item.partId === part.id)
    if (index >= 0) {
      toast.info(`${part.name} is already on this purchase.`)
      form.setFocus(`items.${index}.quantity`)
      return
    }
    lines.append({ partId: part.id, name: part.name, partNo: part.partNo, unit: part.unit, quantity: '', unitCost: '' }, { focusName: `items.${items.length}.quantity` })
    form.clearErrors('items')
  }

  const supplierOptions = Object.fromEntries((suppliers.data ?? []).filter((s) => s.active).map((s) => [String(s.id), s.name]))

  return (
    <form
      noValidate
      onSubmit={submit}
      // Enter moves work forward in a scanner-friendly way, but only the button saves.
      onKeyDown={(event) => event.key === 'Enter' && event.target.tagName === 'INPUT' && event.preventDefault()}
    >
      <PageHeader title="New purchase" description="Saving adds the parts to stock and updates their average cost." back={{ to: '/purchases', label: 'Purchases' }} />
      <div className="grid gap-5">
        <FormError message={formError ?? suppliers.error?.message} />
        <Panel padded>
          <div className="grid gap-4 md:grid-cols-3">
            <SelectField
              form={form}
              name="supplierId"
              label="Supplier"
              options={supplierOptions}
              hint={suppliers.data && Object.keys(supplierOptions).length === 0 ? 'Add a supplier first, on the Suppliers page.' : undefined}
              required
            />
            <TextField form={form} name="purchaseDate" label="Date" type="date" max={today()} required />
            <TextField form={form} name="supplierBillNo" label="Supplier bill number" />
          </div>
        </Panel>
        <Panel className="overflow-visible">
          <div className="border-b p-4">
            <PartPicker onPick={addPart} />
            {itemsError && <p className="mt-1 text-xs text-destructive">{itemsError}</p>}
          </div>
          {lines.fields.length > 0 && (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="px-4">Part</TableHead>
                  <TableHead className="w-36 text-right">Quantity</TableHead>
                  <TableHead className="w-44 text-right">Buying price of one (Rs.)</TableHead>
                  <TableHead className="w-40 text-right">Total</TableHead>
                  <TableHead className="w-14">
                    <span className="sr-only">Remove</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lines.fields.map((line, index) => (
                  <TableRow key={line.id} className="align-top">
                    <TableCell className="px-4 py-3">
                      <span className="font-medium">{line.name}</span>
                      <p className="text-xs text-muted-foreground">
                        {line.partNo}, {UNITS[line.unit]}
                      </p>
                    </TableCell>
                    <TableCell>
                      <LineInput form={form} name={`items.${index}.quantity`} label={`Quantity of ${line.name}`} inputMode="decimal" />
                    </TableCell>
                    <TableCell>
                      <LineInput form={form} name={`items.${index}.unitCost`} label={`Buying price of ${line.name}`} inputMode="decimal" />
                    </TableCell>
                    <TableCell className="py-4 text-right">{money(totals[index] ?? 0)}</TableCell>
                    <TableCell>
                      <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${line.name}`} onClick={() => lines.remove(index)}>
                        <Trash2 />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          <div className="flex items-center justify-end gap-6 p-4">
            <p className="text-right">
              <span className="text-sm text-muted-foreground">Total</span>
              <br />
              <span className="font-heading text-3xl font-bold">{money(addMoney(totals))}</span>
            </p>
            <Button type="submit" size="lg" disabled={saving}>
              {saving ? 'Saving…' : 'Save purchase'}
            </Button>
          </div>
        </Panel>
      </div>
    </form>
  )
}
