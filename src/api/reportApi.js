import { get } from './client'

export const getDashboard = () => get('/dashboard')
export const getRevenueReport = (query) => get('/reports/revenue', query)
