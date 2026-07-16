import { apiClient } from './client'
import type { User } from '../../types'

interface AuthResponse {
  user: User
  token: string
}

export function register(payload: {
  name: string
  email: string
  password: string
  password_confirmation: string
}) {
  return apiClient.post<AuthResponse>('/register', payload).then((res) => res.data)
}

export function login(payload: { email: string; password: string }) {
  return apiClient.post<AuthResponse>('/login', payload).then((res) => res.data)
}

export function logout() {
  return apiClient.post('/logout')
}

export function getCurrentUser() {
  return apiClient.get<User>('/user').then((res) => res.data)
}
