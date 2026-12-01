
import { apiRequest } from './api'

interface AuthResponse {
  success: boolean
  message: string
  token: string
  user: {
    id: number
    name: string
    email: string
  }
}

export function login(email: string, password: string) {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function register(
  name: string,
  email: string,
  password: string
) {
  return apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
}
