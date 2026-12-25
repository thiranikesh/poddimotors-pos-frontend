import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Pagination({ data, onPage }) {
  if (!data || data.totalItems === 0) return null
  const first = data.page * data.size + 1
  const last = Math.min(first + data.size - 1, data.totalItems)
  return (
    <nav aria-label="Pages" className="flex items-center justify-between border-t px-4 py-2 text-sm text-muted-foreground">
      <span>
        {first} to {last} of {data.totalItems}
      </span>
      {data.totalPages > 1 && (
        <span className="flex gap-1">
          <Button variant="outline" size="icon-sm" aria-label="Previous page" disabled={data.page === 0} onClick={() => onPage(data.page - 1)}>
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="icon-sm" aria-label="Next page" disabled={data.page + 1 >= data.totalPages} onClick={() => onPage(data.page + 1)}>
            <ChevronRight />
          </Button>
        </span>
      )}
    </nav>
  )
}
