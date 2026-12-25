import { TextAreaField, TextField } from '@/components/common/fields'

/** Details of the work. Creating and editing a job use the same fields. */
export function JobFields({ form }) {
  return (
    <>
      <TextAreaField form={form} name="problem" label="Reported problem" rows={3} required />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField form={form} name="meterReading" label="Meter reading (km)" inputMode="numeric" />
        <TextField form={form} name="mechanicName" label="Mechanic" />
      </div>
      <TextAreaField form={form} name="notes" label="Notes" rows={2} />
    </>
  )
}
