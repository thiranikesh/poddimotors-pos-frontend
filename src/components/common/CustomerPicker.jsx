import { getCustomers } from '@/api/customerApi'
import { phone } from '@/lib/format'
import { SearchPicker } from './SearchPicker'

const search = async (text) => (await getCustomers({ search: text, active: true, size: 8 })).items

export function CustomerPicker(props) {
  return (
    <SearchPicker
      name="customer"
      label="Find a customer"
      placeholder="Name, phone or registration number"
      search={search}
      renderItem={(customer) => (
        <span className="flex justify-between gap-3">
          <span className="font-medium">{customer.name}</span>
          <span className="text-muted-foreground">{phone(customer.phone)}</span>
        </span>
      )}
      {...props}
    />
  )
}
