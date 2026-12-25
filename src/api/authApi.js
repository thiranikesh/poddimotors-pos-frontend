import { get, post } from './client'

const withCookie = { withCredentials: true }

export const login = (credentials) => post('/auth/login', credentials, withCookie)
export const logout = () => post('/auth/logout', null, withCookie)
export const changePassword = (passwords) => post('/auth/change-password', passwords, withCookie)
export const getMe = () => get('/auth/me')
