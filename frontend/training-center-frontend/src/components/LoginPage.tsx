import React, { useState } from 'react'
import { Lock, User, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()  // Prevent default form submission
    setLoading(true)
    setError(null)
    try {
      // login() updates AuthContext state AND localStorage atomically,
      // so role-dependent UI (header badge, routing) stays in sync.
      await login(username, password)

      // Read the role that was just persisted to decide the landing page.
      // TRAINER, TRAINEE and STUDENT all see the same student dashboard layout
      const role = localStorage.getItem('userRole')
      if (role === 'STUDENT' || role === 'TRAINER' || role === 'TRAINEE') {
        navigate('/', { replace: true })
      } else {
        navigate('/', { replace: true })
      }
    } catch (err: any) {
      setError(err?.message || 'Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="bg-material-strong backdrop-blur-md rounded-3xl p-8 border border-material-border shadow-material max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-title font-semibold tracking-tight text-foreground">Welcome Back</h2>
          <button className="text-sm text-secondary hover:text-foreground apple-press" onClick={() => navigate('/')}>
            ← Back to site
          </button>
        </div>

        {error && (
          <div className="mb-5 flex items-start gap-2 rounded-xl border border-error bg-error/10 px-4 py-3">
            <AlertCircle className="w-4 h-4 text-error mt-0.5 shrink-0" />
            <p className="text-sm text-error">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="username" className="text-xs font-semibold text-secondary block mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 w-5 h-5 text-secondary" />
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:border-foreground"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-xs font-semibold text-secondary block mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-secondary" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:border-foreground"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-foreground text-white text-sm font-medium hover:bg-secondary transition-all shadow-sm ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Logging in...' : 'Sign In'}
          </button>

          <div className="text-center text-sm text-secondary">
            Don't have an account?{' '}
            <a href="#" className="text-foreground hover:text-secondary underline font-medium">
              Sign up
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
