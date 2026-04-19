import { useState, useCallback } from 'react'
import type { Job } from '../types'

const STORAGE_KEY = 'saved_jobs'

function loadSaved(): Record<string, Job> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function useSavedJobs() {
  const [saved, setSaved] = useState<Record<string, Job>>(loadSaved)

  const toggleSave = useCallback((job: Job) => {
    setSaved((prev) => {
      const next = { ...prev }
      if (next[job.id]) {
        delete next[job.id]
      } else {
        next[job.id] = job
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const isSaved = useCallback((jobId: string) => Boolean(saved[jobId]), [saved])
  const savedList = Object.values(saved)

  return { savedList, isSaved, toggleSave }
}
