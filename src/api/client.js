import axios from 'axios'

/** One error format for every page. `fieldErrors` is a list of { field, message }. */
export class ApiError extends Error {
  constructor({ status, code, message, fieldErrors = [] }) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fieldErrors = fieldErrors
  }
}

const baseURL = import.meta.env.VITE_API_URL ?? '/api'

export const client = axios.create({ baseURL, timeout: 30_000 })

// The access token stays in memory only. Never store it in local storage.
let accessToken = null
let renewal = null
let onLoginEnded = () => {}

export const setAccessToken = (token) => {
  accessToken = token
}

export const setLoginEndedHandler = (handler) => {
  onLoginEnded = handler
}

export function toApiError(error) {
  if (error instanceof ApiError) return error
  const body = error.response?.data
  if (body?.message) {
    return new ApiError({ ...body, status: error.response.status })
  }
  if (error.response) {
    return new ApiError({
      status: error.response.status,
      code: 'SERVER_ERROR',
      message: 'Something went wrong. Please try again.',
    })
  }
  return new ApiError({
    status: 0,
    code: 'NO_CONNECTION',
    message: 'The system is not responding. Check that it is running, then try again.',
  })
}

/** Requests that fail together share one renewal. The refresh cookie is sent only here. */
export function renewLogin() {
  renewal ??= axios
    .post(`${baseURL}/auth/refresh`, null, { withCredentials: true, timeout: 30_000 })
    .then(({ data }) => {
      accessToken = data.accessToken
      return data
    })
    .catch((error) => {
      throw toApiError(error)
    })
    .finally(() => {
      renewal = null
    })
  return renewal
}

client.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

client.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config
    const canRenew = error.response?.status === 401 && request && !request.renewed && request.url !== '/auth/login'
    if (!canRenew) throw toApiError(error)
    try {
      await renewLogin()
    } catch (renewError) {
      if (renewError.status === 401) onLoginEnded()
      throw renewError
    }
    return client({ ...request, renewed: true })
  },
)

/** Leaves out empty filters. */
export const params = (values) =>
  Object.fromEntries(Object.entries(values).filter(([, v]) => v !== '' && v !== null && v !== undefined))

export const get = (url, query = {}) => client.get(url, { params: params(query) }).then((r) => r.data)
export const post = (url, body, config) => client.post(url, body, config).then((r) => r.data)
export const put = (url, body) => client.put(url, body).then((r) => r.data)
export const remove = (url) => client.delete(url).then((r) => r.data)
