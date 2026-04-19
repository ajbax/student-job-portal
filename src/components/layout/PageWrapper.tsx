import { Outlet } from 'react-router-dom'
import Header from './Header'

export default function PageWrapper() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f2f3f3]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-[#232F3E] text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 py-8 grid sm:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-semibold text-white mb-2">Student Job Portal</p>
            <p className="text-gray-400 text-xs leading-relaxed">Connecting talented students with employers who value fresh perspectives.</p>
          </div>
          <div>
            <p className="font-semibold text-white mb-2">Quick links</p>
            <ul className="space-y-1 text-xs text-gray-400">
              <li><a href="/jobs" className="hover:text-[#FF9900] transition-colors">Browse Jobs</a></li>
              <li><a href="/register" className="hover:text-[#FF9900] transition-colors">Create Account</a></li>
              <li><a href="/login" className="hover:text-[#FF9900] transition-colors">Sign In</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white mb-2">Support</p>
            <ul className="space-y-1 text-xs text-gray-400">
              <li><span>Help Center</span></li>
              <li><span>Contact Us</span></li>
              <li><span>Privacy Policy</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Student Job Portal. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
