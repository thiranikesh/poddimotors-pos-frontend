import { useCallback, useEffect, useMemo, useState } from 'react'
import * as authApi from '@/api/authApi'
import { renewLogin, setAccessToken, setLoginEndedHandler } from '@/api/client'
import { AuthContext } from './contexts'

const IDLE_LIMIT = 60 * 60 * 1000
const RENEW_AFTER = 5 * 60 * 1000
const CHECK_EVERY = 30 * 1000
// Shared by all open tabs. It holds a time only, never a token.
const ACTIVITY_KEY = 'podii_last_activity'
const ACTIVITY_EVENTS = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']

const readActivity = () => Number(localStorage.getItem(ACTIVITY_KEY)) || 0

/** Status: loading (checking the refresh cookie), out, or in. */
export function AuthProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', user: null, message: null })

  const accept = useCallback((data) => {
    setAccessToken(data.accessToken)
    localStorage.setItem(ACTIVITY_KEY, String(Date.now()))
    setState({ status: 'in', user: data.user, message: null })
  }, [])

  const end = useCallback((message = null) => {
    setAccessToken(null)
    setState({ status: 'out', user: null, message })
  }, [])

  const logout = useCallback(
    async (message) => {
      try {
        await authApi.logout()
      } catch {
        // The login has already ended, or the system is off. Leaving is still right.
      }
      end(message)
    },
    [end],
  )

  useEffect(() => {
    setLoginEndedHandler(() => end('Your login has ended. Please log in again.'))
    renewLogin().then(accept, (error) => end(error.status === 401 ? null : error.message))
  }, [accept, end])

  useEffect(() => {
    if (state.status !== 'in') return
    let renewedAt = Date.now()
    let savedAt = 0
    const noteActivity = () => {
      const now = Date.now()
      if (now - savedAt < 1000) return
      savedAt = now
      localStorage.setItem(ACTIVITY_KEY, String(now))
    }
    const check = () => {
      const now = Date.now()
      const activeAt = readActivity()
      if (now - activeAt >= IDLE_LIMIT) {
        logout('You were logged out after 60 minutes without activity.')
      } else if (activeAt > renewedAt && now - renewedAt >= RENEW_AFTER) {
        renewedAt = now
        renewLogin().catch((error) => {
          if (error.status === 401) end('Your login has ended. Please log in again.')
        })
      }
    }
    ACTIVITY_EVENTS.forEach((name) => window.addEventListener(name, noteActivity, { passive: true }))
    const timer = setInterval(check, CHECK_EVERY)
    return () => {
      ACTIVITY_EVENTS.forEach((name) => window.removeEventListener(name, noteActivity))
      clearInterval(timer)
    }
  }, [state.status, logout, end])

  const value = useMemo(
    () => ({
      ...state,
      isAdmin: state.user?.role === 'ADMIN',
      login: async (credentials) => accept(await authApi.login(credentials)),
      changePassword: async (passwords) => accept(await authApi.changePassword(passwords)),
      logout,
    }),
    [state, accept, logout],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
