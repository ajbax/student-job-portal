import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useMyApplications } from '../../hooks/useStudent'
import { useRecommendations } from '../../hooks/useRecommendations'
import { APPLICATION_STATUS_LABELS, APPLICATION_STATUS_COLORS } from '../../utils/constants'
import { useSavedJobsContext } from '../../context/SavedJobsContext'

const statConfig = [
  { status: 'pending', label: 'Pending', color: 'text-amber-600' },
  { status: 'reviewed', label: 'Under Review', color: 'text-blue-700' },
  { status: 'accepted', label: 'Accepted', color: 'text-green-700' },
  { status: 'rejected', label: 'Rejected', color: 'text-red-600' },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const { applications, isLoading } = useMyApplications()
  const { recommendations, isLoading: recsLoading } = useRecommendations()
  const { savedList } = useSavedJobsContext()

  const counts = applications.reduce<Record<string, number>>((acc, app) => {
    acc[app.status] = (acc[app.status] ?? 0) + 1
    return acc
  }, {})

  return (
    <div>
      <div className="bg-[#232F3E] px-4 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#FF9900] flex items-center justify-center text-[#232F3E] text-lg font-bold">
              {user?.firstName?.[0]}
            </div>
            <div>
              <p className="text-gray-400 text-xs">Student account</p>
              <h1 className="text-white font-bold text-lg">{user?.firstName} {user?.lastName}</h1>
            </div>
          </div>
          <Link to="/jobs">
            <button className="flex items-center gap-2 bg-[#FF9900] hover:bg-[#e88a00] text-[#0f1111] font-semibold text-sm px-4 py-2 rounded transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              Browse Jobs
            </button>
          </Link>
        </div>
      </div>

      <div className="bg-white border-b border-[#d5d9d9]">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <nav className="text-xs text-[#565959] flex items-center gap-1">
            <Link to="/" className="text-[#0066c0] hover:underline">Home</Link>
            <span>›</span>
            <span>Dashboard</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {statConfig.map(({ status, label, color }) => (
            <div key={status} className="bg-white border border-[#d5d9d9] rounded p-4">
              <p className={`text-2xl font-bold ${color}`}>
                {isLoading ? <span className="inline-block w-8 h-7 bg-gray-100 rounded animate-pulse" /> : counts[status] ?? 0}
              </p>
              <p className="text-xs text-[#565959] mt-1">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-6 items-start">
          <div className="flex-1 min-w-0 space-y-4">
            {/* Recent applications */}
            <div className="bg-white border border-[#d5d9d9] rounded">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#d5d9d9] bg-[#f7f8f8]">
                <h2 className="text-sm font-bold text-[#0f1111]">Recent applications</h2>
                {applications.length > 0 && (
                  <Link to="/applications" className="text-xs text-[#0066c0] hover:underline">View all ({applications.length})</Link>
                )}
              </div>
              <div className="p-4">
                {isLoading ? (
                  <div className="space-y-2">{[...Array(3)].map((_, i) => <div key={i} className="h-8 bg-gray-100 rounded animate-pulse" />)}</div>
                ) : applications.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-[#565959] text-sm">No applications yet.</p>
                    <Link to="/jobs" className="text-[#0066c0] hover:underline text-sm mt-1 inline-block">Browse available jobs →</Link>
                  </div>
                ) : (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs text-[#565959] border-b border-[#e7e7e7]">
                        <th className="text-left pb-2 font-medium">Position</th>
                        <th className="text-left pb-2 font-medium hidden sm:table-cell">Company</th>
                        <th className="text-left pb-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f0f2f2]">
                      {applications.slice(0, 5).map((app) => (
                        <tr key={app.id} className="hover:bg-[#f7f8f8]">
                          <td className="py-2 pr-4">
                            <Link to={`/jobs/${app.jobId}`} className="text-[#0066c0] hover:underline font-medium">{app.job?.title ?? 'Position'}</Link>
                          </td>
                          <td className="py-2 pr-4 text-[#565959] hidden sm:table-cell">{app.job?.company}</td>
                          <td className="py-2">
                            <span className={`text-xs px-2 py-0.5 rounded font-medium ${APPLICATION_STATUS_COLORS[app.status]}`}>
                              {APPLICATION_STATUS_LABELS[app.status]}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            {/* Recommended jobs */}
            <div className="bg-white border border-[#d5d9d9] rounded">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#d5d9d9] bg-[#f7f8f8]">
                <div>
                  <h2 className="text-sm font-bold text-[#0f1111]">Recommended for you</h2>
                  <p className="text-xs text-[#565959]">Based on your profile skills</p>
                </div>
                <Link to="/jobs" className="text-xs text-[#0066c0] hover:underline">Browse all</Link>
              </div>
              <div className="p-4">
                {recsLoading ? (
                  <div className="space-y-2">{[...Array(3)].map((_, i) => <div key={i} className="h-10 bg-gray-100 rounded animate-pulse" />)}</div>
                ) : recommendations.length === 0 ? (
                  <p className="text-sm text-[#565959] py-4 text-center">
                    Add skills to your <Link to="/profile" className="text-[#0066c0] hover:underline">profile</Link> to get personalized recommendations.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {recommendations.map((job) => (
                      <div key={job.id} className="flex items-center justify-between gap-3 p-2.5 border border-[#e7e7e7] rounded hover:border-[#e77600] transition-colors">
                        <div className="flex-1 min-w-0">
                          <Link to={`/jobs/${job.id}`} className="text-[#0066c0] hover:underline text-sm font-medium block truncate">{job.title}</Link>
                          <p className="text-xs text-[#565959]">{job.company} · {job.location}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-semibold text-[#a46200] bg-[#fffbf0] border border-[#e6a817] px-2 py-0.5 rounded">
                            {job.matchScore}% match
                          </span>
                          <Link to={`/jobs/${job.id}/apply`} className="text-xs bg-[#FF9900] hover:bg-[#e88a00] text-[#0f1111] font-semibold px-2.5 py-1 rounded transition-colors">
                            Apply
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-64 shrink-0 hidden lg:block space-y-3">
            <div className="bg-[#fffbf0] border border-[#e6a817] rounded p-4">
              <p className="text-sm font-bold text-[#0f1111] mb-1">Complete your profile</p>
              <p className="text-xs text-[#565959] mb-3">A complete profile improves your job matches.</p>
              <Link to="/profile">
                <button className="w-full text-xs bg-[#FF9900] hover:bg-[#e88a00] text-[#0f1111] font-semibold py-1.5 rounded transition-colors">
                  Update profile
                </button>
              </Link>
            </div>

            {savedList.length > 0 && (
              <div className="bg-white border border-[#d5d9d9] rounded p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-[#0f1111]">Saved jobs</h3>
                  <Link to="/saved" className="text-xs text-[#0066c0] hover:underline">View all</Link>
                </div>
                <ul className="space-y-1.5">
                  {savedList.slice(0, 3).map((job) => (
                    <li key={job.id}>
                      <Link to={`/jobs/${job.id}`} className="text-xs text-[#0066c0] hover:underline block truncate">{job.title}</Link>
                      <p className="text-xs text-[#888c8c]">{job.company}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-white border border-[#d5d9d9] rounded p-4">
              <h3 className="text-sm font-bold text-[#0f1111] mb-3">Account</h3>
              <ul className="space-y-1.5 text-xs">
                {[
                  { to: '/profile', label: 'Manage profile' },
                  { to: '/applications', label: 'All applications' },
                  { to: '/saved', label: 'Saved jobs' },
                  { to: '/jobs', label: 'Browse jobs' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-[#0066c0] hover:text-[#c45500] hover:underline">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
