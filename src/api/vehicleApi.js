import { get, post, put } from './client'

export const getVehicles = (query) => get('/vehicles', query)
export const createVehicle = (vehicle) => post('/vehicles', vehicle)
export const updateVehicle = (id, vehicle) => put(`/vehicles/${id}`, vehicle)
