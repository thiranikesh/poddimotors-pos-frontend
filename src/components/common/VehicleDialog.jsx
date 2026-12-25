import { useState } from 'react'
import { createVehicle, updateVehicle } from '@/api/vehicleApi'
import { phone } from '@/lib/format'
import { toValues } from '@/lib/toValues'
import { vehicleSchema } from '@/schemas/vehicleSchema'
import { ActiveField } from './ActiveField'
import { CustomerPicker } from './CustomerPicker'
import { TextField } from './fields'
import { FormDialog } from './FormDialog'
import { Button } from '@/components/ui/button'

const NEW = { registrationNo: '', make: '', model: '', year: '', colour: '', engineNo: '', chassisNo: '', active: 'true' }

export function VehicleDialog({ customer, vehicle, onSaved, onClose }) {
  const [owner, setOwner] = useState(customer)
  const [choosing, setChoosing] = useState(false)
  return (
    <FormDialog
      wide
      title={vehicle ? 'Edit three-wheeler' : 'Add three-wheeler'}
      schema={vehicleSchema}
      values={toValues(NEW, vehicle)}
      onSave={async (data) => {
        const body = { ...data, customerId: owner.id }
        onSaved(vehicle ? await updateVehicle(vehicle.id, body) : await createVehicle(body))
      }}
      onClose={onClose}
    >
      {(form) => (
        <>
          <div className="rounded-md bg-muted px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <p>
                <span className="text-xs text-muted-foreground">Owner</span>
                <br />
                {owner.name}, {phone(owner.phone)}
              </p>
              {vehicle && (
                <Button type="button" variant="outline" size="sm" onClick={() => setChoosing(!choosing)}>
                  {choosing ? 'Keep owner' : 'Change owner'}
                </Button>
              )}
            </div>
            {choosing && (
              <div className="mt-2">
                <CustomerPicker
                  autoFocus
                  onPick={(picked) => {
                    setOwner(picked)
                    setChoosing(false)
                  }}
                />
                <p className="mt-1 text-xs text-muted-foreground">Old jobs and bills stay with the previous owner.</p>
              </div>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField form={form} name="registrationNo" label="Registration number" placeholder="ABC-1234" required autoFocus />
            <TextField form={form} name="make" label="Make" placeholder="Bajaj" />
            <TextField form={form} name="model" label="Model" placeholder="RE 205" />
            <TextField form={form} name="year" label="Year" inputMode="numeric" />
            <TextField form={form} name="colour" label="Colour" />
            <TextField form={form} name="engineNo" label="Engine number" />
            <TextField form={form} name="chassisNo" label="Chassis number" />
            <ActiveField form={form} record={vehicle} />
          </div>
        </>
      )}
    </FormDialog>
  )
}
