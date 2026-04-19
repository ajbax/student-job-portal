import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useSavedJobsContext } from '../../context/SavedJobsContext'
import { APP_NAME } from '../../utils/constants'

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth()
  const { savedList } = useSavedJobsContext()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header>
      {/* Top bar */}
      <div className="bg-[#232F3E] text-white">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/jobs" className="flex items-center gap-2 shrink-0 group">
            <div className="flex items-center gap-1.5">
              <div className="w-7 h-7 bg-[#FF9900] rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-[#232F3E]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 6h-2.18c.07-.44.18-.88.18-1.34C18 2.54 15.96 1 13.5 1c-1.5 0-2.77.7-3.55 1.76L9 4 8.05 2.76C7.27 1.7 6 1 4.5 1 2.04 1 0 2.54 0 4.66 0 5.12.11 5.56.18 6H0v2h20V6z" />
                </svg>
              </div>
              <span className="font-bold text-white text-base tracking-tight">{APP_NAME}</span>
            </div>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-xl hidden sm:flex">
            <div className="flex w-full rounded overflow-hidden border-2 border-[#FF9900]">
              <input
                readOnly
                placeholder="Search jobs, companies, skills…"
                className="flex-1 px-3 py-1.5 text-sm text-[#0f1111] bg-white focus:outline-none placeholder:text-gray-400"
              />
              <button className="bg-[#FF9900] hover:bg-[#e88a00] px-4 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 text-[#0f1111]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right nav */}
          <nav className="flex items-center gap-1 shrink-0">
            {isAuthenticated ? (
              <>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'text-[#FF9900]' : 'text-white hover:text-[#FF9900]'}`
                  }
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/applications"
                  className={({ isActive }) =>
                    `px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'text-[#FF9900]' : 'text-white hover:text-[#FF9900]'}`
                  }
                >
                  Applications
                </NavLink>
                <div className="w-px h-5 bg-white/20 mx-1" />
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'text-[#FF9900]' : 'text-white hover:text-[#FF9900]'}`
                  }
                >
                  <div className="w-6 h-6 rounded-full bg-[#FF9900] flex items-center justify-center text-[#232F3E] text-xs font-bold">
                    {user?.firstName?.[0]}
                  </div>
                  <span className="hidden md:inline">{user?.firstName}</span>
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 text-sm text-white hover:text-[#FF9900] transition-colors"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `px-3 py-1.5 text-sm border border-white/30 rounded transition-colors ${isActive ? 'border-[#FF9900] text-[#FF9900]' : 'text-white hover:border-[#FF9900] hover:text-[#FF9900]'}`
                  }
                >
                  Sign in
                </NavLink>
                <Link
                  to="/register"
                  className="px-3 py-1.5 text-sm bg-[#FF9900] hover:bg-[#e88a00] text-[#0f1111] font-semibold rounded transition-colors"
                >
                  Create account
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* Sub nav */}
      <div className="bg-[#37475A] text-white">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center gap-1 overflow-x-auto scrollbar-none">
          {[
            { to: '/jobs', label: 'Browse Jobs' },
            { to: '/saved', label: savedList.length > 0 ? `Saved (${savedList.length})` : 'Saved Jobs' },
            ...(isAuthenticated ? [
              { to: '/dashboard', label: 'My Dashboard' },
              { to: '/applications', label: 'My Applications' },
              { to: '/profile', label: 'Profile' },
            ] : [
              { to: '/register', label: 'Get Started' },
            ]),
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/jobs'}
              className={({ isActive }) =>
                `px-3 py-1 text-xs whitespace-nowrap rounded transition-colors ${
                  isActive ? 'bg-white/15 text-white' : 'text-gray-200 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  )
}
