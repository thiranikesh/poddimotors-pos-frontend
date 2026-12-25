import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { addJobPart, removeJobPart, updateJobPart } from '@/api/jobApi'
import { DataTable } from '@/components/common/DataTable'
import { Panel } from '@/components/common/Panel'
import { PartPicker } from '@/components/common/PartPicker'
import { Button } from '@/components/ui/button'
import { discountLabel } from '@/lib/bill'
import { money, quantityWithUnit } from '@/lib/format'
import { JobPartDialog } from './JobPartDialog'

export function JobParts({ job, canChange, change }) {
  const [dialog, setDialog] = useState(null)
  const edit = (line) => setDialog({ line, part: { id: line.partId, name: line.name, unit: line.unit } })

  const add = (part) => {
    const line = job.parts.find((item) => item.partId === part.id)
    if (!line) {
      setDialog({ part })
      return
    }
    toast.info(`${part.name} is already on this job. Change its quantity here.`)
    edit(line)
  }

  const columns = [
    {
      header: 'Part',
      cell: (p) => (
        <>
          <span className="font-medium">{p.name}</span>
          <p className="text-xs text-muted-foreground">{p.partNo}</p>
        </>
      ),
    },
    { header: 'Quantity', align: 'right', cell: (p) => quantityWithUnit(p.quantity, p.unit) },
    { header: 'Price', align: 'right', cell: (p) => money(p.unitPrice) },
    { header: 'Discount', align: 'right', cell: discountLabel },
    { header: 'Total', align: 'right', cell: (p) => money(p.netTotal) },
    ...(canChange
      ? [
          {
            header: 'Actions',
            hideHeader: true,
            align: 'right',
            cell: (p) => (
              <span className="inline-flex gap-1">
                <Button variant="ghost" size="icon" aria-label={`Change ${p.name}`} onClick={() => edit(p)}>
                  <Pencil />
                </Button>
                <Button variant="ghost" size="icon" aria-label={`Remove ${p.name}`} onClick={() => change.now(() => removeJobPart(job.id, p.id), `${p.name} returned to stock.`)}>
                  <Trash2 />
                </Button>
              </span>
            ),
          },
        ]
      : []),
  ]

  return (
    <Panel title="Spare parts" className="overflow-visible">
      {canChange && (
        <div className="border-b p-4">
          <PartPicker onPick={add} />
          <p className="mt-1.5 text-xs text-muted-foreground">Parts leave stock when you add them to the job.</p>
        </div>
      )}
      {job.parts.length === 0 ? <p className="p-4 text-sm text-muted-foreground">No spare parts added.</p> : <DataTable source={{ data: job }} rows={job.parts} columns={columns} />}
      {dialog && (
        <JobPartDialog
          part={dialog.part}
          line={dialog.line}
          onSave={async (item) => {
            change.show(await (dialog.line ? updateJobPart(job.id, dialog.line.id, item) : addJobPart(job.id, { partId: dialog.part.id, ...item })))
            setDialog(null)
          }}
          onClose={() => setDialog(null)}
        />
      )}
    </Panel>
  )
}
