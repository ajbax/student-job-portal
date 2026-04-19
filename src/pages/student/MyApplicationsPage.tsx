import { Link } from 'react-router-dom'
import { useMyApplications } from '../../hooks/useStudent'
import { APPLICATION_STATUS_LABELS, APPLICATION_STATUS_COLORS } from '../../utils/constants'
import ApplicationTimeline from '../../components/student/ApplicationTimeline'

export default function MyApplicationsPage() {
  const { applications, isLoading, error } = useMyApplications()

  return (
    <div>
      <div className="bg-[#232F3E] px-4 py-5">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-lg font-bold text-white">My Applications</h1>
          <p className="text-gray-400 text-xs mt-0.5">Track all your job applications in one place</p>
        </div>
      </div>

      <div className="bg-white border-b border-[#d5d9d9]">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <nav className="text-xs text-[#565959] flex items-center gap-1">
            <Link to="/" className="text-[#0066c0] hover:underline">Home</Link>
            <span>›</span>
            <Link to="/dashboard" className="text-[#0066c0] hover:underline">Dashboard</Link>
            <span>›</span>
            <span>Applications</span>
          </nav>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          {!isLoading && (
            <p className="text-sm text-[#565959]">{applications.length} application{applications.length !== 1 ? 's' : ''}</p>
          )}
          <Link to="/jobs">
            <button className="text-xs bg-[#FF9900] hover:bg-[#e88a00] text-[#0f1111] font-semibold px-3 py-1.5 rounded transition-colors">
              + Apply to more jobs
            </button>
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded text-sm mb-4">{error}</div>
        )}

        {isLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white border border-[#d5d9d9] rounded p-4 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
                <div className="h-3 bg-gray-100 rounded w-1/4 mb-4" />
                <div className="h-8 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="bg-white border border-[#d5d9d9] rounded p-10 text-center">
            <svg className="w-10 h-10 text-gray-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
            </svg>
            <p className="text-[#0f1111] font-semibold mb-1">No applications yet</p>
            <p className="text-sm text-[#565959] mb-4">Start applying to find your next opportunity</p>
            <Link to="/jobs">
              <button className="bg-[#FF9900] hover:bg-[#e88a00] text-[#0f1111] font-semibold text-sm px-4 py-2 rounded transition-colors">
                Browse open positions
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="bg-white border border-[#d5d9d9] rounded p-4 hover:border-[#e77600] transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="font-semibold text-[#0f1111]">
                      <Link to={`/jobs/${app.jobId}`} className="text-[#0066c0] hover:text-[#c45500] hover:underline">
                        {app.job?.title ?? 'Position'}
                      </Link>
                    </h2>
                    {app.job && (
                      <p className="text-sm text-[#565959] mt-0.5">
                        {app.job.company} · {app.job.location}
                      </p>
                    )}
                    <p className="text-xs text-[#888c8c] mt-1">
                      Applied {new Date(app.submittedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded font-medium shrink-0 ${APPLICATION_STATUS_COLORS[app.status]}`}>
                    {APPLICATION_STATUS_LABELS[app.status]}
                  </span>
                </div>
                <ApplicationTimeline application={app} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
