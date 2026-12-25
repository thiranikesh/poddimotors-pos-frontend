import { get, post, put } from './client'

export const getCustomers = (query) => get('/customers', query)
export const getCustomer = (id) => get(`/customers/${id}`)
export const getCustomerHistory = (id) => get(`/customers/${id}/history`)
export const createCustomer = (customer) => post('/customers', customer)
export const updateCustomer = (id, customer) => put(`/customers/${id}`, customer)
