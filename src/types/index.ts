export interface Student {
  id: string
  firstName: string
  lastName: string
  email: string
  studentId: string
  program: string
  graduationYear: number
  skills: string[]
  resumeUrl?: string
  createdAt: string
}

export interface Job {
  id: string
  title: string
  company: string
  location: string
  type: 'full-time' | 'part-time' | 'internship' | 'co-op'
  description: string
  requirements: string[]
  deadline: string
  postedAt: string
  isActive: boolean
}

export interface Application {
  id: string
  studentId: string
  jobId: string
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected'
  coverLetter?: string
  submittedAt: string
  job?: Job
}

export interface AuthUser {
  id: string
  email: string
  firstName: string
  lastName: string
}

export interface JobFilters {
  search?: string
  type?: Job['type']
  location?: string
}

export interface ApplicationPayload {
  coverLetter?: string
  resumeUrl?: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  firstName: string
  lastName: string
  email: string
  password: string
  studentId: string
  program: string
  graduationYear: number
}
