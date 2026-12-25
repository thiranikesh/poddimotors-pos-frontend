import { Search } from 'lucide-react'
import { useId, useState } from 'react'
import { toApiError } from '@/api/client'
import { Input } from '@/components/ui/input'
import { useDebounced } from '@/hooks/useDebounced'
import { useLoad } from '@/hooks/useLoad'
import { cn } from '@/lib/utils'

const NOTHING = []

/**
 * A search box with a list of results. Arrow keys and Enter choose a result. A barcode
 * scanner types faster than the search, so Enter then looks the text up directly and picks
 * an exact match.
 */
export function SearchPicker({ label, placeholder, search, isExact, renderItem, onPick, autoFocus, inputRef, large, name }) {
  const listId = useId()
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [message, setMessage] = useState(null)
  const wanted = text.trim()
  const settled = useDebounced(wanted, 200)
  const results = useLoad(`${name}:${settled}`, async () => (settled ? search(settled) : NOTHING))
  const ready = settled === wanted && !results.loading
  const items = wanted ? (results.data ?? NOTHING) : NOTHING

  const pick = (item) => {
    setText('')
    setOpen(false)
    setActive(0)
    setMessage(null)
    onPick(item)
  }

  const lookUp = async () => {
    try {
      const found = await search(wanted)
      const match = found.find((item) => isExact?.(item, wanted)) ?? (found.length === 1 ? found[0] : null)
      if (match) pick(match)
      else if (found.length === 0) setMessage(`Nothing found for "${wanted}".`)
    } catch (cause) {
      setMessage(toApiError(cause).message)
    }
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
      const step = event.key === 'ArrowDown' ? 1 : -1
      if (items.length > 0) setActive((active + step + items.length) % items.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (!wanted) return
      if (ready && items[active]) pick(items[active])
      else lookUp()
    } else if (event.key === 'Escape' && open && wanted) {
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
    }
  }

  const showList = open && wanted !== ''
  const notice = message ?? results.error?.message ?? (ready && items.length === 0 ? 'Nothing found.' : null)

  return (
    <div className="relative">
      <Search className={cn('pointer-events-none absolute left-3 size-4 text-muted-foreground', large ? 'top-4' : 'top-2.5')} aria-hidden />
      <Input
        ref={inputRef}
        role="combobox"
        aria-label={label}
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && items[active] ? `${listId}-${active}` : undefined}
        autoComplete="off"
        autoFocus={autoFocus}
        placeholder={placeholder}
        value={text}
        className={cn('bg-card pl-9', large && 'h-12 text-base md:text-base')}
        onChange={(event) => {
          setText(event.target.value)
          setOpen(true)
          setActive(0)
          setMessage(null)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {showList && (
        <div className="absolute inset-x-0 top-full z-30 mt-1 max-h-80 overflow-y-auto rounded-lg border bg-popover p-1 shadow-lg">
          <ul id={listId} role="listbox" aria-label={label}>
            {items.map((item, index) => (
              <li
                key={item.id}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                className={cn('cursor-pointer rounded-md px-3 py-2 text-sm', index === active && 'bg-accent')}
                onPointerMove={() => setActive(index)}
                // Keeps the focus in the search box
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => pick(item)}
              >
                {renderItem(item)}
              </li>
            ))}
          </ul>
          <p role="status" className={cn('text-sm text-muted-foreground', (notice || !ready) && items.length === 0 && 'px-3 py-2')}>
            {items.length === 0 && (notice ?? (!ready && 'Searching…'))}
          </p>
        </div>
      )}
    </div>
  )
}
