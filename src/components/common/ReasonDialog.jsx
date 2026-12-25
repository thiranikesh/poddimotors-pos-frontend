import { reasonSchema } from '@/schemas/common'
import { TextAreaField } from './fields'
import { FormDialog } from './FormDialog'

/** Confirms a void or cancellation, which always needs a reason. */
export function ReasonDialog({ title, description, submitLabel, onConfirm, onClose }) {
  return (
    <FormDialog title={title} description={description} schema={reasonSchema} values={{ reason: '' }} submitLabel={submitLabel} danger onSave={({ reason }) => onConfirm(reason)} onClose={onClose}>
      {(form) => <TextAreaField form={form} name="reason" label="Reason" required autoFocus />}
    </FormDialog>
  )
}
