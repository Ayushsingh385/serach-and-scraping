import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import HeroSearch from '../components/HeroSearch'
import JobCard from '../components/JobCard'
import Footer from '../components/Footer'

export default function Home() {
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await fetch('/api/jobs/trending')
        const data = await res.json()
        if (data.success) setTrending(data.jobs)
      } catch (err) {
        console.error('Failed to fetch trending:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchTrending()
  }, [])

  return (
    <div>
      <Navbar />
      <HeroSearch />

      <section className="trending-section">
        <h2 className="section-title">🔥 Trending Jobs</h2>
        <p className="section-subtitle">Popular positions being hired right now across top companies</p>

        {loading ? (
          <div className="loading-grid">
            {Array.from({ length: 4 }).map((_, i) => (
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
        ) : (
          <div className="trending-grid">
            {trending.map((job, i) => (
              <JobCard
                key={job.id}
                job={job}
                style={{ animationDelay: `${i * 0.06}s` }}
              />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  )
}
