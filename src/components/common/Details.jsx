/** Label and value pairs. Items are [label, value]; empty values show as "-". */
export function Details({ items, className = 'grid-cols-2' }) {
  return (
    <dl className={`grid gap-x-6 gap-y-3 ${className}`}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="break-words whitespace-pre-wrap">{value === null || value === undefined || value === '' ? '-' : value}</dd>
        </div>
      ))}
    </dl>
  )
}
