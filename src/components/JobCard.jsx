import { MapPin, Clock, DollarSign, Bookmark, ExternalLink } from 'lucide-react'

const LOGO_GRADIENTS = [
  'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  'linear-gradient(135deg, #06b6d4, #3b82f6)',
  'linear-gradient(135deg, #f59e0b, #f43f5e)',
  'linear-gradient(135deg, #10b981, #06b6d4)',
  'linear-gradient(135deg, #8b5cf6, #f43f5e)',
  'linear-gradient(135deg, #f43f5e, #f59e0b)',
  'linear-gradient(135deg, #3b82f6, #10b981)',
]

function getGradient(company) {
  let hash = 0
  for (let i = 0; i < company.length; i++) hash = company.charCodeAt(i) + ((hash << 5) - hash)
  return LOGO_GRADIENTS[Math.abs(hash) % LOGO_GRADIENTS.length]
}

function timeAgo(dateStr) {
  const days = Math.floor((Date.now() - new Date(dateStr)) / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  return `${Math.floor(days / 30)}mo ago`
}

export default function JobCard({ job, onSave, style, saved = false }) {
  const handleSave = async () => {
    try {
      await fetch('/api/jobs/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(job),
      })
      if (onSave) onSave(job)
    } catch (err) {
      console.error('Failed to save job:', err)
    }
  }

  return (
    <div className="job-card" style={style}>
      <div className="job-card-header">
        <div className="job-card-logo" style={{ background: getGradient(job.company) }}>
          {job.company.charAt(0)}
        </div>
        <div className="job-card-info">
          <h3>{job.title}</h3>
          <span className="company-name">{job.company}</span>
        </div>
      </div>

      <div className="job-card-meta">
        <span><MapPin size={13} /> {job.location}</span>
        <span><Clock size={13} /> {timeAgo(job.postedDate)}</span>
        {job.salary && job.salary !== 'Not specified' && (
          <span><DollarSign size={13} /> {job.salary}</span>
        )}
      </div>

      <div className="job-card-tags">
        <span className={`badge ${
          job.type === 'Full-time' ? '' :
          job.type === 'Contract' ? 'badge-orange' :
          job.type === 'Part-time' ? 'badge-purple' :
          job.type === 'Internship' ? 'badge-green' : 'badge-rose'
        }`}>
          {job.type}
        </span>
        {(job.tags || []).slice(0, 3).map((tag, i) => (
          <span key={i} className="tag">{tag}</span>
        ))}
      </div>

      <div className="job-card-actions">
        <button
          className={`btn ${saved ? 'btn-primary' : 'btn-secondary'}`}
          onClick={handleSave}
          disabled={saved}
          id={`save-job-${job.id}`}
        >
          <Bookmark size={14} />
          {saved ? 'Saved' : 'Save'}
        </button>
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          id={`apply-job-${job.id}`}
        >
          <ExternalLink size={14} />
          Apply
        </a>
        <span className="job-card-source">via {job.source}</span>
      </div>
    </div>
  )
}
