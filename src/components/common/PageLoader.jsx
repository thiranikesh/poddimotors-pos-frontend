import { LoaderCircle } from 'lucide-react'

export function PageLoader({ label = 'Loading' }) {
  return (
    <div role="status" className="flex min-h-60 items-center justify-center gap-2 text-muted-foreground">
      <LoaderCircle className="size-5 animate-spin motion-reduce:animate-none" aria-hidden />
      {label}…
    </div>
  )
}
