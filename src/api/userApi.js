import { get, post, put } from './client'

export const getUsers = () => get('/users')
export const createUser = (user) => post('/users', user)
export const updateUser = (id, user) => put(`/users/${id}`, user)
export const resetPassword = (id, newPassword) => post(`/users/${id}/reset-password`, { newPassword })
