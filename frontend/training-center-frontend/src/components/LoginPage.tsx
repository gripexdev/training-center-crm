import React, { useState } from 'react'
import { Lock, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password })
      })
      const data = await response.json()

      if (response.ok) {
        // Store token in localStorage
        localStorage.setItem('token', data.token)
        localStorage.setItem('userRole', data.role)
        localStorage.setItem('userEmail', data.email)
        localStorage.setItem('username', data.email)
        // Redirect based on role
        if (data.role === 'STUDENT') {
          navigate('/student')
        } else {
          navigate('/')
        }
      } else {
        alert(data.error || 'Login failed')
      }
    } catch (error) {
      alert('An error occurred. Please try again.')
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