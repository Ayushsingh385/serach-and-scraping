import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Mail, Lock, User, Sparkles, Eye, EyeOff, AlertCircle } from 'lucide-react'

export default function Login() {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login, register } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      let result
      if (isRegister) {
        if (!name.trim()) { setError('Name is required'); setLoading(false); return }
        result = await register(name.trim(), email.trim(), password)
      } else {
        result = await login(email.trim(), password)
      }

      if (result.success) {
        navigate('/')
      } else {
        setError(result.error || 'Something went wrong')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-bg" />

      <div className="login-container">
        {/* Left panel — branding */}
        <div className="login-branding">
          <div className="login-brand-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 'var(--radius-md)',
                background: 'var(--gradient-primary)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem'
              }}>⚡</div>
              <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>
                <span className="gradient-text">JobAgent</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--accent-blue)', fontWeight: 600, background: 'rgba(59,130,246,0.12)', padding: '2px 8px', borderRadius: '100px', marginLeft: 6 }}>AI</span>
              </span>
            </div>
            <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 900, lineHeight: 1.2, marginBottom: 16 }}>
              Find your dream job<br />
              <span className="gradient-text">with AI power</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: 380 }}>
              Sign in to save jobs, track applications, and let our intelligent agent find the perfect match for you.
            </p>

            <div style={{ display: 'flex', gap: 24, marginTop: 40 }}>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-blue)' }}>12,500+</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Jobs</div>
              </div>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-purple)' }}>850+</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Companies</div>
              </div>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-green)' }}>~3s</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Avg Search</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel — form */}
        <div className="login-form-panel">
          <div className="login-form-wrapper">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>
              {isRegister ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 28 }}>
              {isRegister ? 'Join thousands of job seekers' : 'Sign in to your account'}
            </p>

            {error && (
              <div className="login-error animate-fade-in">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {isRegister && (
                <div className="login-field animate-fade-in">
                  <label>Full Name</label>
                  <div className="login-input-group">
                    <User size={16} />
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      id="register-name"
                    />
                  </div>
                </div>
              )}

              <div className="login-field">
                <label>Email</label>
                <div className="login-input-group">
                  <Mail size={16} />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    id="login-email"
                  />
                </div>
              </div>

              <div className="login-field">
                <label>Password</label>
                <div className="login-input-group">
                  <Lock size={16} />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder={isRegister ? 'Min 6 characters' : '••••••••'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={isRegister ? 6 : 1}
                    id="login-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{ color: 'var(--text-muted)', padding: 4 }}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary login-submit-btn"
                disabled={loading}
                id="login-submit"
              >
                {loading ? (
                  <div className="login-spinner" />
                ) : (
                  <>
                    <Sparkles size={16} />
                    {isRegister ? 'Create Account' : 'Sign In'}
                  </>
                )}
              </button>
            </form>

            <div className="login-switch">
              {isRegister ? 'Already have an account?' : "Don't have an account?"}
              <button
                onClick={() => { setIsRegister(!isRegister); setError('') }}
                className="login-switch-btn"
                id="login-toggle"
              >
                {isRegister ? 'Sign In' : 'Create Account'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
