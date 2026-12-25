import { Plus } from 'lucide-react'
import { useState } from 'react'
import { VehicleDialog } from '@/components/common/VehicleDialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** The three-wheelers of one customer, as large buttons. */
export function VehicleChoice({ customer, vehicles, value, onChange, onAdded }) {
  const [adding, setAdding] = useState(false)
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">Three-wheeler</legend>
      <div className="flex flex-wrap gap-2">
        {vehicles.map((vehicle) => (
          <button
            key={vehicle.id}
            type="button"
            aria-pressed={vehicle.id === value}
            onClick={() => onChange(vehicle.id)}
            className={cn(
              'min-w-44 rounded-lg border-2 px-3 py-2 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              vehicle.id === value ? 'border-ink bg-accent' : 'border-border bg-card hover:bg-muted',
            )}
          >
            <span className="font-heading text-xl font-bold">{vehicle.registrationNo}</span>
            <span className="block text-xs text-muted-foreground">{[vehicle.make, vehicle.model, vehicle.colour].filter(Boolean).join(' ') || 'No details'}</span>
          </button>
        ))}
        <Button type="button" variant="outline" className="h-auto min-h-14 border-dashed" onClick={() => setAdding(true)}>
          <Plus /> Add three-wheeler
        </Button>
      </div>
      {adding && (
        <VehicleDialog
          customer={customer}
          onSaved={(vehicle) => {
            setAdding(false)
            onAdded(vehicle)
          }}
          onClose={() => setAdding(false)}
        />
      )}
    </fieldset>
  )
}
