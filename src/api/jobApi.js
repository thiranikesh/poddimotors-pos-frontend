import { get, post, put, remove } from './client'

export const getJobs = (query) => get('/jobs', query)
export const getJob = (id) => get(`/jobs/${id}`)
export const createJob = (job) => post('/jobs', job)
export const updateJob = (id, details) => put(`/jobs/${id}`, details)
export const changeJobStatus = (id, status, reason) => post(`/jobs/${id}/status`, { status, reason })
export const payJob = (id, payment) => post(`/jobs/${id}/invoice`, payment)

// Every change to the items returns the whole job with its new totals.
export const addJobService = (id, item) => post(`/jobs/${id}/services`, item)
export const updateJobService = (id, itemId, item) => put(`/jobs/${id}/services/${itemId}`, item)
export const removeJobService = (id, itemId) => remove(`/jobs/${id}/services/${itemId}`)
export const addJobPart = (id, item) => post(`/jobs/${id}/parts`, item)
export const updateJobPart = (id, itemId, item) => put(`/jobs/${id}/parts/${itemId}`, item)
export const removeJobPart = (id, itemId) => remove(`/jobs/${id}/parts/${itemId}`)
