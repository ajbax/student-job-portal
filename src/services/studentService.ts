import type { Student, Application } from '../types'
import apiClient from './apiClient'

export const getProfile = () => apiClient.get<Student>('/student/profile')

export const updateProfile = (data: Partial<Student>) =>
  apiClient.put<Student>('/student/profile', data)

export const getMyApplications = () =>
  apiClient.get<Application[]>('/student/applications')
