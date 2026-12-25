import { ClipboardList, Pencil, Plus, Receipt } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { toast } from 'sonner'
import { getCustomer, getCustomerHistory } from '@/api/customerApi'
import { ActiveBadge } from '@/components/common/ActiveBadge'
import { CustomerDialog } from '@/components/common/CustomerDialog'
import { DataTable } from '@/components/common/DataTable'
import { Details } from '@/components/common/Details'
import { ErrorState } from '@/components/common/ErrorState'
import { invoiceColumns } from '@/components/common/invoiceColumns'
import { jobColumns } from '@/components/common/jobColumns'
import { PageHeader } from '@/components/common/PageHeader'
import { PageLoader } from '@/components/common/PageLoader'
import { Panel } from '@/components/common/Panel'
import { VehicleDialog } from '@/components/common/VehicleDialog'
import { Button } from '@/components/ui/button'
import { useLoad } from '@/hooks/useLoad'
import { money, phone } from '@/lib/format'

export function CustomerPage() {
  const { id } = useParams()
  const source = useLoad(`customer:${id}`, () => getCustomer(id))
  const history = useLoad(`customer-history:${id}`, () => getCustomerHistory(id))
  const [dialog, setDialog] = useState(null)
  const customer = source.data
  if (source.error && !customer) return <ErrorState error={source.error} onRetry={source.reload} />
  if (!customer) return <PageLoader />

  const close = () => setDialog(null)
  const saved = (message) => () => {
    toast.success(message)
    close()
    source.reload()
  }

  const vehicleColumns = [
    { header: 'Registration', cell: (v) => <span className="font-medium">{v.registrationNo}</span> },
    { header: 'Make and model', cell: (v) => [v.make, v.model].filter(Boolean).join(' ') || '-' },
    { header: 'Year', cell: (v) => v.year ?? '-' },
    { header: 'Colour', cell: (v) => v.colour ?? '-' },
    { header: 'Engine number', cell: (v) => v.engineNo ?? '-' },
    { header: 'Chassis number', cell: (v) => v.chassisNo ?? '-' },
    { header: 'Status', cell: (v) => <ActiveBadge active={v.active} /> },
    {
      header: 'Actions',
      hideHeader: true,
      align: 'right',
      cell: (v) => (
        <Button variant="outline" size="sm" onClick={() => setDialog({ type: 'vehicle', vehicle: v })}>
          Edit
        </Button>
      ),
    },
  ]

  return (
    <>
      <PageHeader title={customer.name} back={{ to: '/customers', label: 'Customers' }} badge={!customer.active && <ActiveBadge active={false} />}>
        <Button variant="outline" onClick={() => setDialog({ type: 'customer' })}>
          <Pencil /> Edit
        </Button>
        {customer.active && (
          <Button asChild>
            <Link to={`/jobs/new?customer=${customer.id}`}>
              <Plus /> New job
            </Link>
          </Button>
        )}
      </PageHeader>
      <div className="grid gap-5">
        <Panel padded>
          <Details
            className="grid-cols-2 lg:grid-cols-4"
            items={[
              ['Phone', phone(customer.phone)],
              ['Total spent', money(history.data?.totalSpent)],
              ['Address', customer.address],
              ['Notes', customer.notes],
            ]}
          />
        </Panel>
        <Panel
          title="Three-wheelers"
          actions={
            customer.active && (
              <Button variant="outline" size="sm" onClick={() => setDialog({ type: 'vehicle' })}>
                <Plus /> Add three-wheeler
              </Button>
            )
          }
        >
          <DataTable source={source} rows={customer.vehicles} columns={vehicleColumns} empty={{ title: 'No three-wheelers yet' }} />
        </Panel>
        <Panel title="Repair jobs">
          <DataTable source={history} rows={history.data?.jobs} columns={jobColumns({ withCustomer: false })} empty={{ icon: ClipboardList, title: 'No repair jobs yet' }} />
        </Panel>
        <Panel title="Bills">
          <DataTable source={history} rows={history.data?.invoices} columns={invoiceColumns({ withCustomer: false })} empty={{ icon: Receipt, title: 'No bills yet' }} />
        </Panel>
      </div>
      {dialog?.type === 'customer' && <CustomerDialog customer={customer} onSaved={saved('Customer saved.')} onClose={close} />}
      {dialog?.type === 'vehicle' && <VehicleDialog customer={customer} vehicle={dialog.vehicle} onSaved={saved('Three-wheeler saved.')} onClose={close} />}
    </>
  )
}
