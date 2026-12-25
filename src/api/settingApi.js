import { get, put } from './client'

export const getSettings = () => get('/settings')
export const updateSettings = (settings) => put('/settings', settings)
