import { StatusBadge } from './StatusBadge'

export function ActiveBadge({ active }) {
  return <StatusBadge tone={active ? 'success' : 'neutral'}>{active ? 'Active' : 'Not active'}</StatusBadge>
}
