export const APP_NAME = import.meta.env.VITE_APP_NAME as string
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string

export const JOB_TYPES = ['full-time', 'part-time', 'internship', 'co-op'] as const

export const APPLICATION_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  reviewed: 'Under Review',
  accepted: 'Accepted',
  rejected: 'Rejected',
}

export const APPLICATION_STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  reviewed: 'bg-blue-100 text-blue-800',
  accepted: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
}
