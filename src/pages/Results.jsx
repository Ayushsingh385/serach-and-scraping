import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Search, MapPin, Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar'
import AgentStatus from '../components/AgentStatus'
import FilterPanel from '../components/FilterPanel'
import JobCard from '../components/JobCard'
import Footer from '../components/Footer'

export default function Results() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [savedIds, setSavedIds] = useState(new Set())
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [searchLocation, setSearchLocation] = useState(searchParams.get('location') || '')
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || '',
    experience: '',
    remote: '',
    minSalary: 0,
    source: '',
  })

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchQuery) params.set('q', searchQuery)
      if (searchLocation) params.set('location', searchLocation)
      if (filters.type) params.set('type', filters.type)

      const res = await fetch(`/api/jobs/search?${params.toString()}`)
      const data = await res.json()
      if (data.success) setJobs(data.jobs)

      // Also fetch saved IDs
      const savedRes = await fetch('/api/jobs/saved')
      const savedData = await savedRes.json()
      if (savedData.success) {
        setSavedIds(new Set(savedData.jobs.map(j => j.id)))
      }
    } catch (err) {
      console.error('Search failed:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [searchParams.toString()])

  // Client-side filtering
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      if (filters.type && job.type !== filters.type) return false
      if (filters.remote) {
        const loc = job.location.toLowerCase()
        if (filters.remote === 'Remote' && !loc.includes('remote')) return false
        if (filters.remote === 'On-site' && loc.includes('remote')) return false
      }
      if (filters.source && job.source !== filters.source) return false
      return true
    })
  }, [jobs, filters])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery) params.set('q', searchQuery)
    if (searchLocation) params.set('location', searchLocation)
    if (filters.type) params.set('type', filters.type)
    navigate(`/results?${params.toString()}`)
    fetchJobs()
  }

  const handleSave = (job) => {
    setSavedIds(prev => new Set([...prev, job.id]))
  }

  return (
    <div className="results-page">
      <Navbar />

      {/* Mini search bar */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, maxWidth: 'var(--container-max)', margin: '0 auto', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '8px 14px' }}>
            <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '0.875rem', color: 'var(--text-primary)' }}
              placeholder="Search jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="results-search-input"
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '8px 14px', width: 200 }}>
            <MapPin size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '0.875rem', color: 'var(--text-primary)' }}
              placeholder="Location"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              id="results-location-input"
            />
          </div>
          <button type="submit" className="btn btn-primary" id="results-search-btn">
            <Sparkles size={14} />
            Search
          </button>
        </form>
      </div>

      <div className="results-layout">
        <FilterPanel filters={filters} onChange={setFilters} />

        <div>
          <AgentStatus isSearching={loading} />

          <div className="results-count">
            {!loading && (
              <>
                Showing <strong>{filteredJobs.length}</strong> results
                {searchParams.get('q') && <> for "<strong>{searchParams.get('q')}</strong>"</>}
                {searchParams.get('location') && <> in <strong>{searchParams.get('location')}</strong></>}
              </>
            )}
          </div>

          {loading ? (
            <div className="loading-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="loading-card">
                  <div className="skel-header">
                    <div className="skel-avatar skeleton" />
                    <div className="skel-lines">
                      <div className="skel-line w-75 skeleton" />
                      <div className="skel-line w-50 skeleton" />
                    </div>
                  </div>
                  <div className="skel-line w-100 skeleton" style={{ height: 10, marginTop: 8 }} />
                  <div className="skel-tags">
                    <div className="skel-tag skeleton" />
                    <div className="skel-tag skeleton" />
                    <div className="skel-tag skeleton" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No jobs found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="results-grid">
              {filteredJobs.map((job, i) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onSave={handleSave}
                  saved={savedIds.has(job.id)}
                  style={{ animationDelay: `${i * 0.04}s` }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
