import { useState, useEffect } from 'react'

const AGENT_MESSAGES = [
  { text: 'Initializing search agent...', progress: 10 },
  { text: 'Connecting to LinkedIn...', progress: 20 },
  { text: 'Scanning Indeed listings...', progress: 35 },
  { text: 'Parsing Glassdoor results...', progress: 50 },
  { text: 'Fetching remote jobs from Remotive...', progress: 65 },
  { text: 'Analyzing 2,847 job listings...', progress: 75 },
  { text: 'Ranking and filtering results...', progress: 85 },
  { text: 'Preparing your results...', progress: 95 },
]

export default function AgentStatus({ isSearching }) {
  const [messageIndex, setMessageIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isSearching) {
      setMessageIndex(0)
      setProgress(0)
      return
    }

    setMessageIndex(0)
    setProgress(10)

    const interval = setInterval(() => {
      setMessageIndex(prev => {
        const next = prev + 1
        if (next >= AGENT_MESSAGES.length) {
          clearInterval(interval)
          return prev
        }
        setProgress(AGENT_MESSAGES[next].progress)
        return next
      })
    }, 600)

    return () => clearInterval(interval)
  }, [isSearching])

  if (!isSearching && progress === 0) return null

  const msg = AGENT_MESSAGES[messageIndex]

  return (
    <div className="agent-status-bar animate-fade-in">
      <div className={`agent-status-dot ${isSearching ? 'active' : 'idle'}`} />
      <div className="agent-status-text">
        <strong>AI Agent</strong> — {isSearching ? msg.text : 'Search complete ✓'}
      </div>
      <div className="agent-progress-bar">
        <div
          className="agent-progress-fill"
          style={{ width: `${isSearching ? msg.progress : 100}%` }}
        />
      </div>
    </div>
  )
}
