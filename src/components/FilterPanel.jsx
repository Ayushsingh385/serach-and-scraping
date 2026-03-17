import { SlidersHorizontal } from 'lucide-react'

export default function FilterPanel({ filters, onChange }) {
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value })
  }

  return (
    <aside className="filter-panel">
      <h3>
        <SlidersHorizontal size={16} />
        Filters
      </h3>

      {/* Job Type */}
      <div className="filter-group">
        <div className="filter-group-label">Job Type</div>
        {['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'].map(type => (
          <label key={type} className={`filter-option ${filters.type === type ? 'active' : ''}`}>
            <input
              type="radio"
              name="jobType"
              checked={filters.type === type}
              onChange={() => handleChange('type', filters.type === type ? '' : type)}
            />
            {type}
          </label>
        ))}
      </div>

      {/* Experience Level */}
      <div className="filter-group">
        <div className="filter-group-label">Experience</div>
        {['Entry Level', 'Mid Level', 'Senior', 'Lead', 'Executive'].map(level => (
          <label key={level} className={`filter-option ${filters.experience === level ? 'active' : ''}`}>
            <input
              type="radio"
              name="experience"
              checked={filters.experience === level}
              onChange={() => handleChange('experience', filters.experience === level ? '' : level)}
            />
            {level}
          </label>
        ))}
      </div>

      {/* Remote */}
      <div className="filter-group">
        <div className="filter-group-label">Work Mode</div>
        {['Remote', 'On-site', 'Hybrid'].map(mode => (
          <label key={mode} className={`filter-option ${filters.remote === mode ? 'active' : ''}`}>
            <input
              type="radio"
              name="remote"
              checked={filters.remote === mode}
              onChange={() => handleChange('remote', filters.remote === mode ? '' : mode)}
            />
            {mode}
          </label>
        ))}
      </div>

      {/* Salary Range */}
      <div className="filter-group">
        <div className="filter-group-label">Min Salary</div>
        <div className="filter-range">
          <input
            type="range"
            min="0"
            max="200000"
            step="10000"
            value={filters.minSalary || 0}
            onChange={(e) => handleChange('minSalary', Number(e.target.value))}
          />
          <span className="range-value">
            ${((filters.minSalary || 0) / 1000).toFixed(0)}k+
          </span>
        </div>
      </div>

      {/* Source */}
      <div className="filter-group">
        <div className="filter-group-label">Source</div>
        {['LinkedIn', 'Indeed', 'Glassdoor', 'Remotive', 'AngelList', 'GitHub Jobs'].map(source => (
          <label key={source} className={`filter-option ${filters.source === source ? 'active' : ''}`}>
            <input
              type="checkbox"
              checked={filters.source === source}
              onChange={() => handleChange('source', filters.source === source ? '' : source)}
            />
            {source}
          </label>
        ))}
      </div>

      {/* Clear */}
      <button
        className="btn btn-secondary"
        style={{ width: '100%', marginTop: 8 }}
        onClick={() => onChange({ type: '', experience: '', remote: '', minSalary: 0, source: '' })}
        id="clear-filters-btn"
      >
        Clear All Filters
      </button>
    </aside>
  )
}
