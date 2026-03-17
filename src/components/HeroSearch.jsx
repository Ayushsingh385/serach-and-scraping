import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Sparkles } from 'lucide-react'

export default function HeroSearch() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [jobType, setJobType] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (location) params.set('location', location)
    if (jobType) params.set('type', jobType)
    navigate(`/results?${params.toString()}`)
  }

  return (
    <section className="hero-section">
      <div className="hero-bg" />
      <div className="hero-content animate-fade-in-up">
        <h1 className="hero-title">
          Your AI-Powered<br />
          <span className="gradient-text">Job Search Agent</span>
        </h1>
        <p className="hero-subtitle">
          Let our intelligent agent scan thousands of listings across LinkedIn, Indeed, Glassdoor and more — finding your perfect match in seconds.
        </p>

        <form onSubmit={handleSearch}>
          <div className="hero-search-bar">
            <div className="search-input-group">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Job title, skill, or company..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                id="hero-search-input"
              />
            </div>
            <div className="divider" />
            <div className="search-input-group">
              <MapPin size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Location or Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                id="hero-location-input"
              />
            </div>
            <button type="submit" className="search-btn" id="hero-search-btn">
              <div className="pulse-dot" />
              <Sparkles size={16} />
              Search with AI
            </button>
          </div>

          <div className="hero-filters">
            <select value={jobType} onChange={(e) => setJobType(e.target.value)} id="hero-type-filter">
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
              <option value="Freelance">Freelance</option>
            </select>
          </div>
        </form>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="stat-value">12,500+</div>
            <div className="stat-label">Active Jobs</div>
          </div>
          <div className="hero-stat">
            <div className="stat-value">850+</div>
            <div className="stat-label">Companies</div>
          </div>
          <div className="hero-stat">
            <div className="stat-value">6</div>
            <div className="stat-label">Sources</div>
          </div>
          <div className="hero-stat">
            <div className="stat-value">~3s</div>
            <div className="stat-label">Avg. Search</div>
          </div>
        </div>
      </div>
    </section>
  )
}
