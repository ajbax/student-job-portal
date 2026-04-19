import { useState, useEffect, useCallback } from 'react'
import type { Job, JobFilters } from '../types'
import { getJobs } from '../services/jobService'
import { logger } from '../utils/logger'

const PAGE_SIZE = 9

export function useJobs(initialFilters?: JobFilters) {
  const [jobs, setJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<JobFilters>(initialFilters ?? {})
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  const fetchJobs = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await getJobs({ ...filters, page, limit: PAGE_SIZE })
      setJobs(res.data.items)
      setTotalPages(res.data.totalPages)
      setTotal(res.data.total)
    } catch (err) {
      logger.error('Failed to fetch jobs', err)
      setError('Failed to load jobs. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [filters, page])

  useEffect(() => {
    fetchJobs()
  }, [fetchJobs])

  const applyFilters = useCallback((newFilters: JobFilters) => {
    setFilters(newFilters)
    setPage(1)
  }, [])

  return { jobs, isLoading, error, total, page, totalPages, setPage, setFilters: applyFilters, refetch: fetchJobs }
}
