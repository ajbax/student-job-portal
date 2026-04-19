import type { AuthUser, LoginPayload, RegisterPayload } from '../types'
import apiClient from './apiClient'

export const login = (payload: LoginPayload) =>
  apiClient.post<{ user: AuthUser }>('/auth/login', payload)

export const register = (payload: RegisterPayload) =>
  apiClient.post<{ user: AuthUser }>('/auth/register', payload)

export const logout = () => apiClient.post('/auth/logout')

export const getMe = () => apiClient.get<AuthUser>('/auth/me')
