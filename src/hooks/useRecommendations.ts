import { useState, useEffect } from 'react'
import type { Job } from '../types'
import { getRecommendations } from '../services/jobService'
import { logger } from '../utils/logger'

export function useRecommendations() {
  const [recommendations, setRecommendations] = useState<(Job & { matchScore: number })[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getRecommendations()
      .then((res) => setRecommendations(res.data))
      .catch((err) => logger.error('Failed to load recommendations', err))
      .finally(() => setIsLoading(false))
  }, [])

  return { recommendations, isLoading }
}
