
const API_URL = 'http://localhost:5000/api'

interface ApiResponse {
  success: boolean
  message?: string
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers = new Headers(options.headers)

  headers.set('Content-Type', 'application/json')

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await response.json() as T & ApiResponse

  if (!response.ok) {
    throw new Error(data.message || 'Có lỗi xảy ra.')
  }

  return data
}
