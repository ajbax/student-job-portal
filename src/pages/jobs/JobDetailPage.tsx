import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import type { Job } from '../../types'
import { getJob } from '../../services/jobService'
import { useAuth } from '../../context/AuthContext'
import Button from '../../components/common/Button'
import { logger } from '../../utils/logger'

const typeLabels: Record<Job['type'], string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  internship: 'Internship',
  'co-op': 'Co-op',
}

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { isAuthenticated } = useAuth()
  const [job, setJob] = useState<Job | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    setIsLoading(true)
    getJob(id)
      .then((res) => setJob(res.data))
      .catch((err) => {
        logger.error('Failed to load job', err)
        setError('Job not found.')
      })
      .finally(() => setIsLoading(false))
  }, [id])

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6 animate-pulse">
        <div className="h-3 bg-gray-200 rounded w-40 mb-4" />
        <div className="flex gap-6">
          <div className="flex-1 bg-white border border-[#d5d9d9] rounded p-6">
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-2" />
            <div className="h-4 bg-gray-100 rounded w-1/4 mb-6" />
            <div className="space-y-2">
              {[...Array(6)].map((_, i) => <div key={i} className="h-3 bg-gray-100 rounded" />)}
            </div>
          </div>
          <div className="w-64 shrink-0 hidden lg:block">
            <div className="bg-white border border-[#d5d9d9] rounded p-5 h-48" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-[#565959]">{error ?? 'Job not found'}</p>
        <Link to="/jobs" className="text-[#0066c0] hover:underline text-sm mt-2 inline-block">← Back to search results</Link>
      </div>
    )
  }

  const deadline = new Date(job.deadline).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  const posted = new Date(job.postedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  const daysLeft = Math.ceil((new Date(job.deadline).getTime() - Date.now()) / 86400000)

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Breadcrumb */}
      <nav className="text-xs text-[#565959] flex items-center gap-1 mb-4">
        <Link to="/" className="text-[#0066c0] hover:underline">Home</Link>
        <span>›</span>
        <Link to="/jobs" className="text-[#0066c0] hover:underline">Jobs</Link>
        <span>›</span>
        <span className="text-[#0f1111]">{job.title}</span>
      </nav>

      <div className="flex gap-6 items-start">
        {/* Main panel */}
        <div className="flex-1 min-w-0">
          <div className="bg-white border border-[#d5d9d9] rounded">
            {/* Job header */}
            <div className="p-5 border-b border-[#d5d9d9]">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-xl font-bold text-[#0f1111]">{job.title}</h1>
                  <p className="text-[#0066c0] font-medium mt-1">{job.company}</p>
                  <div className="flex flex-wrap gap-3 mt-2 text-sm text-[#565959]">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                      {job.location}
                    </span>
                    <span className="px-2 py-0.5 bg-[#f0f2f2] border border-[#d5d9d9] rounded text-xs">
                      {typeLabels[job.type]}
                    </span>
                    <span className="text-xs">Posted {posted}</span>
                  </div>
                </div>
                {job.isActive ? (
                  isAuthenticated ? (
                    <Link to={`/jobs/${job.id}/apply`}>
                      <Button size="lg">Apply now</Button>
                    </Link>
                  ) : (
                    <Link to="/login" state={{ from: `/jobs/${job.id}/apply` }}>
                      <Button size="lg">Sign in to apply</Button>
                    </Link>
                  )
                ) : (
                  <span className="text-sm text-red-600 font-medium border border-red-300 bg-red-50 px-3 py-1.5 rounded">
                    No longer accepting applications
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-5">
              <h2 className="text-base font-bold text-[#0f1111] mb-3">Job description</h2>
              <p className="text-sm text-[#0f1111] leading-relaxed whitespace-pre-line mb-6">{job.description}</p>

              <h2 className="text-base font-bold text-[#0f1111] mb-3">Requirements</h2>
              <ul className="space-y-2 mb-6">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#0f1111]">
                    <span className="text-[#2CA5FF] font-bold mt-0.5 shrink-0">›</span>
                    {req}
                  </li>
                ))}
              </ul>

              {job.isActive && !isAuthenticated && (
                <div className="bg-[#eff8ff] border border-[#93c5fd] rounded p-4 text-sm">
                  <p className="font-semibold text-[#0f1111] mb-1">Ready to apply?</p>
                  <p className="text-[#565959] mb-3">Sign in or create an account to submit your application.</p>
                  <div className="flex gap-2">
                    <Link to="/login" state={{ from: `/jobs/${job.id}/apply` }}>
                      <Button>Sign in to apply</Button>
                    </Link>
                    <Link to="/register">
                      <Button variant="secondary">Create account</Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-64 shrink-0 hidden lg:block space-y-3">
          <div className="bg-white border border-[#d5d9d9] rounded p-4">
            <h3 className="text-sm font-bold text-[#0f1111] mb-3">Job overview</h3>
            <dl className="space-y-2 text-xs">
              {[
                { label: 'Company', value: job.company },
                { label: 'Location', value: job.location },
                { label: 'Type', value: typeLabels[job.type] },
                { label: 'Posted', value: posted },
                { label: 'Deadline', value: deadline },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-[#565959]">{label}</dt>
                  <dd className="font-medium text-[#0f1111] mt-0.5">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {daysLeft > 0 && (
            <div className={`rounded p-3 text-xs text-center border ${daysLeft <= 7 ? 'bg-red-50 border-red-300 text-red-700' : 'bg-[#eff8ff] border-[#93c5fd] text-[#1578b8]'}`}>
              <p className="font-bold text-base">{daysLeft}</p>
              <p>day{daysLeft !== 1 ? 's' : ''} remaining to apply</p>
            </div>
          )}

          {job.isActive && isAuthenticated && (
            <Link to={`/jobs/${job.id}/apply`} className="block">
              <Button size="lg" className="w-full">Apply now</Button>
            </Link>
          )}
        </aside>
      </div>
    </div>
  )
}
