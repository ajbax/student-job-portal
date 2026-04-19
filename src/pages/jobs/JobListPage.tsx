import { useJobs } from '../../hooks/useJobs'
import type { JobFilters } from '../../types'
import JobCard from '../../components/jobs/JobCard'
import JobFiltersBar from '../../components/jobs/JobFiltersBar'
import Pagination from '../../components/common/Pagination'
import { Link } from 'react-router-dom'
import { useSavedJobsContext } from '../../context/SavedJobsContext'

const PAGE_SIZE = 9

export default function JobListPage() {
  const { jobs, isLoading, error, total, page, totalPages, setPage, setFilters } = useJobs()
  const { savedList } = useSavedJobsContext()

  return (
    <div>
      {/* Hero */}
      <div className="bg-[#232F3E] py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[#FF9900] text-xs font-semibold uppercase tracking-widest mb-1">Student Job Portal</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Find Your Next Opportunity</h1>
              <p className="text-gray-400 text-sm mt-1">Internships, co-ops, and full-time roles for students</p>
            </div>
            <div className="flex gap-3 text-center shrink-0">
              {[
                { value: isLoading ? '…' : String(total), label: 'Open positions' },
                { value: String(savedList.length) || '0', label: 'Saved jobs' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 border border-white/20 rounded px-4 py-2 min-w-[80px]">
                  <p className="text-[#FF9900] font-bold text-lg">{stat.value}</p>
                  <p className="text-gray-300 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Left sidebar */}
          <aside className="w-56 shrink-0 hidden lg:block">
            <div className="bg-white border border-[#d5d9d9] rounded p-4 sticky top-[93px]">
              <h2 className="text-sm font-bold text-[#0f1111] border-b border-[#d5d9d9] pb-2 mb-3">Refine results</h2>
              <div className="space-y-4 text-xs text-[#565959]">
                <div>
                  <p className="font-semibold text-[#0f1111] mb-2">Job Type</p>
                  {['full-time', 'part-time', 'internship', 'co-op'].map((t) => (
                    <label key={t} className="flex items-center gap-2 py-0.5 cursor-pointer hover:text-[#0066c0]">
                      <input type="checkbox" className="accent-[#FF9900]" />
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </label>
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-[#0f1111] mb-2">Posted within</p>
                  {['Last 24 hours', 'Last 7 days', 'Last 30 days'].map((t) => (
                    <label key={t} className="flex items-center gap-2 py-0.5 cursor-pointer hover:text-[#0066c0]">
                      <input type="radio" name="posted" className="accent-[#FF9900]" />
                      {t}
                    </label>
                  ))}
                </div>
                {savedList.length > 0 && (
                  <div className="pt-2 border-t border-[#e7e7e7]">
                    <Link to="/saved" className="flex items-center gap-1.5 text-[#0066c0] hover:underline font-medium">
                      <svg className="w-3.5 h-3.5 text-[#FF9900]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                      </svg>
                      Saved jobs ({savedList.length})
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 min-w-0">
            <div className="bg-white border border-[#d5d9d9] rounded p-4 mb-4">
              <JobFiltersBar onFilter={(filters: JobFilters) => setFilters(filters)} />
            </div>

            <div className="flex items-center justify-between mb-3">
              <nav className="text-xs text-[#565959] flex items-center gap-1">
                <Link to="/" className="text-[#0066c0] hover:underline">Home</Link>
                <span>›</span>
                <span>Jobs</span>
              </nav>
              {!isLoading && (
                <p className="text-xs text-[#565959]">{total} result{total !== 1 ? 's' : ''}</p>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded text-sm mb-4">{error}</div>
            )}

            {isLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="bg-white border border-[#d5d9d9] rounded animate-pulse">
                    <div className="p-4 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-1/3" />
                      <div className="h-3 bg-gray-100 rounded w-1/4" />
                      <div className="h-3 bg-gray-100 rounded w-full" />
                      <div className="h-3 bg-gray-100 rounded w-5/6" />
                    </div>
                    <div className="h-9 bg-gray-50 border-t border-[#d5d9d9]" />
                  </div>
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="bg-white border border-[#d5d9d9] rounded p-10 text-center">
                <p className="text-[#0f1111] font-semibold mb-1">No results found</p>
                <p className="text-sm text-[#565959]">Try broadening your search or clearing filters</p>
              </div>
            ) : (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  {jobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  total={total}
                  pageSize={PAGE_SIZE}
                  onPageChange={setPage}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
