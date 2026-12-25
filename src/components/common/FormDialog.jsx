import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useSaveForm } from '@/hooks/useSaveForm'
import { cn } from '@/lib/utils'
import { FormError } from './FormError'

/** Render this only while it is open, so it always starts with fresh values. */
export function FormDialog({ title, description, schema, values, onSave, onClose, submitLabel = 'Save', wide = false, danger = false, children }) {
  const { form, submit, saving, formError } = useSaveForm({ schema, values, onSave })
  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent className={cn('max-h-[92vh] overflow-y-auto', wide ? 'sm:max-w-2xl' : 'sm:max-w-md')}>
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-semibold">{title}</DialogTitle>
          <DialogDescription className={cn(!description && 'sr-only')}>{description ?? title}</DialogDescription>
        </DialogHeader>
        <form
          noValidate
          className="grid gap-4"
          onSubmit={(event) => {
            // A dialog can be opened from inside another form.
            event.stopPropagation()
            submit(event)
          }}
        >
          <FormError message={formError} />
          {children(form)}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
              Close
            </Button>
            <Button type="submit" variant={danger ? 'destructive' : 'default'} disabled={saving}>
              {saving ? 'Saving…' : submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
