import { useState } from 'react'
import { useDebounced } from './useDebounced'
import { useLoad } from './useLoad'

/** Search text, filters and page number for a list. Changing a filter returns to page 1. */
export function useSearchList(name, load, initialFilters = {}) {
  const [search, setSearchText] = useState('')
  const [filters, setFilterValues] = useState(initialFilters)
  const [page, setPage] = useState(0)
  const query = { ...filters, search: useDebounced(search.trim()), page }
  const source = useLoad(`${name}:${JSON.stringify(query)}`, () => load(query))
  return {
    source,
    search,
    setSearch: (text) => {
      setSearchText(text)
      setPage(0)
    },
    filters,
    setFilter: (key, value) => {
      setFilterValues((old) => ({ ...old, [key]: value }))
      setPage(0)
    },
    setPage,
  }
}
