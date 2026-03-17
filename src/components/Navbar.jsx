import { Link, useLocation } from 'react-router-dom'
import { Search, LayoutDashboard, Zap, LogOut, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const location = useLocation()
  const [savedCount, setSavedCount] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const { user, logout } = useAuth()

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await fetch('/api/jobs/saved')
        const data = await res.json()
        if (data.success) setSavedCount(data.count)
      } catch { /* ignore */ }
    }
    fetchSaved()
    const interval = setInterval(fetchSaved, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="navbar" style={{ boxShadow: scrolled ? 'var(--shadow-sm)' : 'none' }}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <Zap size={18} />
          </div>
          <span className="logo-text-gradient">JobAgent</span>
          <span style={{ fontSize: '0.65rem', color: 'var(--accent-blue)', fontWeight: 600, background: 'rgba(59,130,246,0.12)', padding: '2px 8px', borderRadius: '100px', marginLeft: '-4px' }}>AI</span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            <Search size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            <span className="nav-label">Search</span>
          </Link>
          <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
            <LayoutDashboard size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            <span className="nav-label">Dashboard</span>
            {savedCount > 0 && <span className="saved-count-badge">{savedCount}</span>}
          </Link>

          {user && (
            <div className="navbar-user">
              <div className="navbar-avatar">
                <User size={14} />
              </div>
              <span className="navbar-username">{user.name}</span>
              <button onClick={logout} className="btn btn-ghost navbar-logout" title="Sign out">
                <LogOut size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
