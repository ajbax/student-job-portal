import { createContext, useContext, type ReactNode } from 'react'
import { useSavedJobs } from '../hooks/useSavedJobs'
import type { Job } from '../types'

interface SavedJobsContextValue {
  savedList: Job[]
  isSaved: (jobId: string) => boolean
  toggleSave: (job: Job) => void
}

const SavedJobsContext = createContext<SavedJobsContextValue | null>(null)

export function SavedJobsProvider({ children }: { children: ReactNode }) {
  const value = useSavedJobs()
  return <SavedJobsContext.Provider value={value}>{children}</SavedJobsContext.Provider>
}

export function useSavedJobsContext() {
  const ctx = useContext(SavedJobsContext)
  if (!ctx) throw new Error('useSavedJobsContext must be used within SavedJobsProvider')
  return ctx
}
