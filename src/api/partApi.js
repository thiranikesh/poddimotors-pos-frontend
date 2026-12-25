import { get, post, put } from './client'

export const getParts = (query) => get('/parts', query)
export const getPart = (id) => get(`/parts/${id}`)
export const getPartCategories = () => get('/parts/categories')
export const createPart = (part) => post('/parts', part)
export const updatePart = (id, part) => put(`/parts/${id}`, part)
export const getMovements = (id, query) => get(`/parts/${id}/movements`, query)
export const adjustStock = (id, adjustment) => post(`/parts/${id}/adjustments`, adjustment)
