import type { Job, JobFilters, ApplicationPayload } from '../types'
import apiClient from './apiClient'

export interface JobsPage {
  items: Job[]
  total: number
  page: number
  totalPages: number
  limit: number
}

export const getJobs = (filters?: JobFilters & { page?: number; limit?: number }) =>
  apiClient.get<JobsPage>('/jobs', { params: filters })

export const getJob = (id: string) =>
  apiClient.get<Job>(`/jobs/${id}`)

export const applyToJob = (jobId: string, payload: ApplicationPayload) =>
  apiClient.post(`/jobs/${jobId}/apply`, payload)

export const getRecommendations = () =>
  apiClient.get<(Job & { matchScore: number })[]>('/student/recommendations')
