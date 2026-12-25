import { MapPinOff } from 'lucide-react'
import { Link } from 'react-router'
import { EmptyState } from '@/components/common/EmptyState'

export function NotFoundPage() {
  return (
    <EmptyState icon={MapPinOff} title="This page does not exist">
      <Link to="/" className="underline">
        Go to the dashboard
      </Link>
    </EmptyState>
  )
}
