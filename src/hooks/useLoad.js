import { useCallback, useEffect, useEffectEvent, useState } from 'react'
import { toApiError } from '@/api/client'

/**
 * Loads data when `key` changes. The old data stays on screen while new data loads, so
 * lists do not jump. `reload` fetches the same data again.
 */
export function useLoad(key, load) {
  const [version, setVersion] = useState(0)
  const [state, setState] = useState({ id: null, data: null, error: null })
  const id = `${key}#${version}`
  const run = useEffectEvent(load)

  useEffect(() => {
    let current = true
    run().then(
      (data) => current && setState({ id, data, error: null }),
      (error) => current && setState((old) => ({ id, data: old.data, error: toApiError(error) })),
    )
    return () => {
      current = false
    }
  }, [id])

  const reload = useCallback(() => setVersion((v) => v + 1), [])
  const setData = useCallback((data) => setState((old) => ({ ...old, data, error: null })), [])

  return { data: state.data, error: state.error, loading: state.id !== id, reload, setData }
}
