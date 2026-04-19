import { Link } from 'react-router-dom'
import { useSavedJobsContext } from '../../context/SavedJobsContext'
import JobCard from '../../components/jobs/JobCard'

export default function SavedJobsPage() {
  const { savedList } = useSavedJobsContext()

  return (
    <div>
      <div className="bg-[#232F3E] px-4 py-5">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-lg font-bold text-white">Saved Jobs</h1>
          <p className="text-gray-400 text-xs mt-0.5">Jobs you bookmarked for later</p>
        </div>
      </div>

      <div className="bg-white border-b border-[#d5d9d9]">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <nav className="text-xs text-[#565959] flex items-center gap-1">
            <Link to="/" className="text-[#0066c0] hover:underline">Home</Link>
            <span>›</span>
            <Link to="/jobs" className="text-[#0066c0] hover:underline">Jobs</Link>
            <span>›</span>
            <span>Saved</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {savedList.length === 0 ? (
          <div className="bg-white border border-[#d5d9d9] rounded p-10 text-center">
            <svg className="w-10 h-10 text-gray-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
            </svg>
            <p className="text-[#0f1111] font-semibold mb-1">No saved jobs yet</p>
            <p className="text-sm text-[#565959] mb-4">Click the bookmark icon on any job to save it for later</p>
            <Link to="/jobs">
              <button className="bg-[#FF9900] hover:bg-[#e88a00] text-[#0f1111] font-semibold text-sm px-4 py-2 rounded transition-colors">
                Browse jobs
              </button>
            </Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-[#565959] mb-4">{savedList.length} saved job{savedList.length !== 1 ? 's' : ''}</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {savedList.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
