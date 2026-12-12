const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'https://docker-bakend-1.onrender.com'
).replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request(path, { token, ...options } = {}) {
  const headers = new Headers(options.headers)

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  })
  const responseText = await response.text()
  let data

  try {
    data = responseText ? JSON.parse(responseText) : {}
  } catch {
    data = { msg: responseText }
  }

  if (!response.ok) {
    throw new ApiError(
      data.msg || `Request failed (${response.status})`,
      response.status,
    )
  }

  return data
}

export const api = {
  login: (credentials) => request('/api/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  register: (details) => request('/api/register', {
    method: 'POST',
    body: JSON.stringify(details),
  }),
  getProducts: (token) => request('/products?maxlimit=100', { token }),
  createProduct: (token, product) => request('/products', {
    method: 'POST',
    token,
    body: JSON.stringify(product),
  }),
  updateProduct: (token, id, product) => request(`/product/${id}`, {
    method: 'PATCH',
    token,
    body: JSON.stringify(product),
  }),
  deleteProduct: (token, id) => request(`/product/${id}`, {
    method: 'DELETE',
    token,
  }),
}
