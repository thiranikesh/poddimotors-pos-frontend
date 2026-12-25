import { get, post } from './client'

export const getInvoices = (query) => get('/invoices', query)
export const getInvoice = (id) => get(`/invoices/${id}`)
export const voidInvoice = (id, reason) => post(`/invoices/${id}/void`, { reason })
