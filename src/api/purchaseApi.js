import { get, post } from './client'

export const getPurchases = (query) => get('/purchases', query)
export const getPurchase = (id) => get(`/purchases/${id}`)
export const createPurchase = (purchase) => post('/purchases', purchase)
export const voidPurchase = (id, reason) => post(`/purchases/${id}/void`, { reason })
