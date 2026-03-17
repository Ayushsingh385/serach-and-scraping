import { Trash2 } from 'lucide-react'

const STATUS_OPTIONS = ['saved', 'applied', 'interview', 'offer', 'rejected']

const STATUS_COLORS = {
  saved: 'var(--accent-blue)',
  applied: 'var(--accent-purple)',
  interview: 'var(--accent-orange)',
  offer: 'var(--accent-green)',
  rejected: 'var(--accent-rose)',
}

export default function SavedJobs({ jobs, onStatusChange, onDelete }) {
  if (!jobs || jobs.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>No saved jobs yet</h3>
        <p>Start searching and save jobs you're interested in!</p>
      </div>
    )
  }

  return (
    <div className="saved-jobs-list">
      {jobs.map(job => (
        <div key={job.id} className="saved-job-item">
          <div
            style={{
              width: 4,
              height: 40,
              borderRadius: 2,
              background: STATUS_COLORS[job.status] || 'var(--accent-blue)',
              flexShrink: 0,
            }}
          />
          <div className="saved-job-info">
            <h4>{job.title}</h4>
            <p>{job.company} · {job.location}</p>
          </div>
          <div className="saved-job-status">
            <select
              value={job.status}
              onChange={(e) => onStatusChange(job.id, e.target.value)}
              style={{ borderColor: STATUS_COLORS[job.status] }}
            >
              {STATUS_OPTIONS.map(s => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div className="saved-job-actions">
            {job.url && (
              <a href={job.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
                View
              </a>
            )}
            <button
              className="btn btn-ghost"
              onClick={() => onDelete(job.id)}
              style={{ color: 'var(--accent-rose)' }}
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
