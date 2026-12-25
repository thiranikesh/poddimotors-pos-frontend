import { useWatch } from 'react-hook-form'
import { toast } from 'sonner'
import { updateSettings } from '@/api/settingApi'
import logo from '@/assets/logo.png'
import { FormError } from '@/components/common/FormError'
import { SelectField, TextAreaField, TextField } from '@/components/common/fields'
import { Panel } from '@/components/common/Panel'
import { Button } from '@/components/ui/button'
import { useSaveForm } from '@/hooks/useSaveForm'
import { useSettings } from '@/hooks/useSettings'
import { shrinkImage } from '@/lib/image'
import { PRINT_FORMATS } from '@/lib/labels'
import { settingsSchema } from '@/schemas/settingsSchema'

export function ShopSettings() {
  const { settings, setSettings } = useSettings()
  const { form, submit, saving, formError } = useSaveForm({
    schema: settingsSchema,
    values: { ...settings, maxCashierDiscount: String(settings.maxCashierDiscount) },
    onSave: async (data) => {
      setSettings(await updateSettings(data))
      toast.success('Settings saved.')
    },
  })
  const shopLogo = useWatch({ control: form.control, name: 'shopLogo' })

  const chooseLogo = async (event) => {
    const [file] = event.target.files
    event.target.value = ''
    if (!file) return
    try {
      form.setValue('shopLogo', await shrinkImage(file))
    } catch {
      toast.error('This picture cannot be opened. Use a PNG or JPEG file.')
    }
  }

  return (
    <Panel title="Shop and bills" padded>
      <form onSubmit={submit} noValidate className="grid gap-5">
        <FormError message={formError} />
        <div className="grid gap-4 md:grid-cols-2">
          <TextField form={form} name="shopName" label="Shop name" required />
          <TextField form={form} name="shopPhone" label="Phone number" />
          <TextAreaField form={form} name="shopAddress" label="Address" rows={2} />
          <TextAreaField form={form} name="billFooter" label="Message at the bottom of bills" rows={2} />
          <SelectField form={form} name="defaultPrintFormat" label="Usual bill format" options={PRINT_FORMATS} required />
          <TextField form={form} name="maxCashierDiscount" label="Highest discount for a Cashier (%)" inputMode="decimal" hint="Admins have no limit." required />
        </div>
        <div className="flex items-center gap-4">
          <img src={shopLogo || logo} alt="Logo on A4 bills" className="size-20 rounded-md border object-contain p-1" />
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <label className="focus-within:ring-3 focus-within:ring-ring/50">
                Choose another logo
                <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={chooseLogo} />
              </label>
            </Button>
            {shopLogo && (
              <Button type="button" variant="ghost" onClick={() => form.setValue('shopLogo', '')}>
                Use the Podii Motors logo
              </Button>
            )}
          </div>
        </div>
        <div>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save settings'}
          </Button>
        </div>
      </form>
    </Panel>
  )
}
