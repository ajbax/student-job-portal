import { Link } from 'react-router-dom'
import type { Job } from '../../types'
import { useSavedJobsContext } from '../../context/SavedJobsContext'

interface JobCardProps {
  job: Job
  matchScore?: number
}

const typeLabels: Record<Job['type'], string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  internship: 'Internship',
  'co-op': 'Co-op',
}

export default function JobCard({ job, matchScore }: JobCardProps) {
  const { isSaved, toggleSave } = useSavedJobsContext()
  const saved = isSaved(job.id)
  const deadline = new Date(job.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  const daysLeft = Math.ceil((new Date(job.deadline).getTime() - Date.now()) / 86400000)

  return (
    <div className="bg-white border border-[#d5d9d9] rounded hover:border-[#2CA5FF] hover:shadow-md transition-all group">
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <Link
              to={`/jobs/${job.id}`}
              className="text-[#0066c0] hover:text-[#1a8fd4] hover:underline font-medium text-sm line-clamp-1"
            >
              {job.title}
            </Link>
            <p className="text-sm text-[#0f1111] font-medium mt-0.5">{job.company}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {matchScore !== undefined && (
              <span className="text-[10px] px-1.5 py-0.5 bg-[#eff8ff] border border-[#93c5fd] text-[#1578b8] rounded font-semibold">
                {matchScore}% match
              </span>
            )}
            <span className="text-xs px-2 py-0.5 bg-[#f0f2f2] text-[#565959] border border-[#d5d9d9] rounded">
              {typeLabels[job.type]}
            </span>
            <button
              onClick={(e) => { e.preventDefault(); toggleSave(job) }}
              title={saved ? 'Remove from saved' : 'Save job'}
              className={`p-1 rounded transition-colors ${saved ? 'text-[#2CA5FF]' : 'text-[#888c8c] hover:text-[#2CA5FF]'}`}
            >
              <svg className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
          <span className="flex items-center gap-1 text-xs text-[#565959]">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            {job.location}
          </span>
          <span className={`text-xs font-medium ${daysLeft <= 7 ? 'text-red-600' : 'text-[#565959]'}`}>
            {daysLeft > 0 ? `${daysLeft}d left` : 'Closed'} · {deadline}
          </span>
        </div>

        <p className="text-xs text-[#565959] line-clamp-2 leading-relaxed">{job.description}</p>
      </div>

      <div className="px-4 py-2.5 bg-[#f7f8f8] border-t border-[#d5d9d9] flex items-center justify-between">
        <div className="flex gap-1 flex-wrap">
          {job.requirements.slice(0, 3).map((req, i) => (
            <span key={i} className="text-xs px-1.5 py-0.5 bg-white border border-[#d5d9d9] text-[#565959] rounded">
              {req.length > 18 ? req.slice(0, 18) + '…' : req}
            </span>
          ))}
        </div>
        <Link
          to={`/jobs/${job.id}`}
          className="text-xs text-[#0066c0] hover:text-[#1a8fd4] hover:underline whitespace-nowrap ml-2"
        >
          View →
        </Link>
      </div>
    </div>
  )
}
