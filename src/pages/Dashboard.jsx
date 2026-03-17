import { useState, useEffect } from 'react'
import { Bookmark, Send, Users, Trophy } from 'lucide-react'
import Navbar from '../components/Navbar'
import SavedJobs from '../components/SavedJobs'
import Footer from '../components/Footer'

export default function Dashboard() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchSaved = async () => {
    try {
      const res = await fetch('/api/jobs/saved')
      const data = await res.json()
      if (data.success) setJobs(data.jobs)
    } catch (err) {
      console.error('Failed to fetch saved jobs:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSaved()
  }, [])

  const handleStatusChange = async (id, status) => {
    try {
      await fetch(`/api/jobs/saved/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      setJobs(prev => prev.map(j => j.id === id ? { ...j, status } : j))
    } catch (err) {
      console.error('Failed to update status:', err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`/api/jobs/saved/${id}`, { method: 'DELETE' })
      setJobs(prev => prev.filter(j => j.id !== id))
    } catch (err) {
      console.error('Failed to delete:', err)
    }
  }

  const stats = {
    total: jobs.length,
    applied: jobs.filter(j => j.status === 'applied').length,
    interviews: jobs.filter(j => j.status === 'interview').length,
    offers: jobs.filter(j => j.status === 'offer').length,
  }

  return (
    <div className="dashboard-page">
      <Navbar />

      <div className="dashboard-content">
        <div className="dashboard-header animate-fade-in-up">
          <h1>Your Dashboard</h1>
          <p>Track your job applications and manage your pipeline</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card animate-fade-in-up stagger-1">
            <div className="stat-icon" style={{ background: 'rgba(59, 130, 246, 0.12)' }}>
              <Bookmark size={20} style={{ color: 'var(--accent-blue)' }} />
            </div>
            <div className="stat-number" style={{ color: 'var(--accent-blue)' }}>{stats.total}</div>
            <div className="stat-label">Saved Jobs</div>
          </div>

          <div className="stat-card animate-fade-in-up stagger-2">
            <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.12)' }}>
              <Send size={20} style={{ color: 'var(--accent-purple)' }} />
            </div>
            <div className="stat-number" style={{ color: 'var(--accent-purple)' }}>{stats.applied}</div>
            <div className="stat-label">Applied</div>
          </div>

          <div className="stat-card animate-fade-in-up stagger-3">
            <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.12)' }}>
              <Users size={20} style={{ color: 'var(--accent-orange)' }} />
            </div>
            <div className="stat-number" style={{ color: 'var(--accent-orange)' }}>{stats.interviews}</div>
            <div className="stat-label">Interviews</div>
          </div>

          <div className="stat-card animate-fade-in-up stagger-4">
            <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.12)' }}>
              <Trophy size={20} style={{ color: 'var(--accent-green)' }} />
            </div>
            <div className="stat-number" style={{ color: 'var(--accent-green)' }}>{stats.offers}</div>
            <div className="stat-label">Offers</div>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 72, borderRadius: 'var(--radius-lg)' }} />
            ))}
          </div>
        ) : (
          <SavedJobs
            jobs={jobs}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        )}
      </div>

      <Footer />
    </div>
  )
}
