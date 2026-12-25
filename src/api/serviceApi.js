import { get, post, put } from './client'

export const getServices = (query) => get('/services', query)
export const createService = (service) => post('/services', service)
export const updateService = (id, service) => put(`/services/${id}`, service)
