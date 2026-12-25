import { get, post, put } from './client'

export const getSuppliers = () => get('/suppliers')
export const createSupplier = (supplier) => post('/suppliers', supplier)
export const updateSupplier = (id, supplier) => put(`/suppliers/${id}`, supplier)
