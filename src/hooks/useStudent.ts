import { useState, useEffect } from 'react'
import type { Application } from '../types'
import { getMyApplications } from '../services/studentService'
import { logger } from '../utils/logger'

export function useMyApplications() {
  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getMyApplications()
      .then((res) => setApplications(res.data))
      .catch((err) => {
        logger.error('Failed to load applications', err)
        setError('Failed to load applications.')
      })
      .finally(() => setIsLoading(false))
  }, [])

  return { applications, isLoading, error }
}
