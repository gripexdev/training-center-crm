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
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 border border-[#EAEAEA] shadow-sm max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#111111]">Welcome Back</h2>
          <button className="text-sm text-[#858585] hover:text-[#111111]" onClick={() => navigate('/')}>
            ← Back to site
          </button>
        </div>

        {error && (
          <div className="mb-5 flex items-start gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3">
            <AlertCircle className="w-4 h-4 text-[#EF4444] mt-0.5 shrink-0" />
            <p className="text-sm text-[#B91C1C]">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="username" className="text-xs font-semibold text-[#858585] block mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 w-5 h-5 text-[#858585]" />
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAEAEA] bg-white text-[#111111] text-sm focus:outline-none focus:border-[#111111]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-xs font-semibold text-[#858585] block mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-[#858585]" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#EAEAEA] bg-white text-[#111111] text-sm focus:outline-none focus:border-[#111111]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#111111] text-white text-sm font-medium hover:bg-black transition-all shadow-sm ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Logging in...' : 'Sign In'}
          </button>

          <div className="text-center text-sm text-[#858585]">
            Don't have an account?{' '}
            <a href="#" className="text-[#111111] hover:text-[#858585] underline font-medium">
              Sign up
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
