import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { EmptyState } from './EmptyState'
import { ErrorState } from './ErrorState'

/**
 * Columns are { header, cell(row), align, className }. Give `source` the result of useLoad,
 * and `rows` when the rows are inside a page of results. The first column should hold a link
 * or button when rows can be opened, so the keyboard works too.
 */
export function DataTable({ source, rows, columns, rowKey = (row) => row.id, empty, rowClassName }) {
  const { data, error, loading, reload } = source
  if (error && !data) return <ErrorState error={error} onRetry={reload} />
  const items = rows ?? data?.items ?? data ?? []
  if (data && items.length === 0) return <EmptyState {...empty} />
  const align = (column) => cn(column.align === 'right' && 'text-right', column.className)
  return (
    <>
      {error && (
        <p role="alert" className="border-b bg-destructive/10 px-4 py-2 text-sm text-destructive">
          {error.message}
        </p>
      )}
      <Table aria-busy={loading} className={cn('transition-opacity', loading && data && 'opacity-60')}>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead key={column.header} className={cn('px-4 text-xs font-semibold text-muted-foreground', align(column))}>
                {column.hideHeader ? <span className="sr-only">{column.header}</span> : column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {!data
            ? Array.from({ length: 6 }, (_, i) => (
                <TableRow key={i}>
                  {columns.map((column) => (
                    <TableCell key={column.header} className="px-4 py-3">
                      <Skeleton className="h-4 w-3/4" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : items.map((row) => (
                <TableRow key={rowKey(row)} className={rowClassName?.(row)}>
                  {columns.map((column) => (
                    <TableCell key={column.header} className={cn('px-4 py-2.5', align(column))}>
                      {column.cell(row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
        </TableBody>
      </Table>
    </>
  )
}
