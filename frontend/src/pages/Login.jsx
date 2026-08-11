import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { TrendingUp, Sparkles, CheckCircle2, ArrowLeft, Lock, Mail } from 'lucide-react'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        email,
        password,
      })

      login({
        accessToken: response.data.access_token,
        user: response.data.user,
      })
      navigate('/dashboard')
    } catch (apiError) {
      setError(apiError?.response?.data?.error || 'Login failed. Please verify credentials.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 grid grid-cols-1 lg:grid-cols-12 selection:bg-blue-500 selection:text-white font-sans">
      {/* Left Brand & Message Panel */}
      <section className="lg:col-span-6 relative overflow-hidden bg-slate-900/90 border-r border-slate-800/80 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Brand Link */}
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <TrendingUp className="text-white" size={22} />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                PriceWatcher
              </span>
              <span className="ml-1 text-xs font-extrabold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                AI
              </span>
            </div>
          </Link>
        </div>

        {/* Hero Message Content */}
        <div className="relative z-10 my-12 space-y-6 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-blue-500/30 text-blue-400 text-xs font-semibold">
            <Sparkles size={14} className="text-blue-400 animate-pulse" />
            <span>Welcome Back to Pricing Intelligence</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Command Your Restaurant Menu Strategy
          </h1>

          <p className="text-base text-slate-400 leading-relaxed">
            Access real-time competitor menu benchmarks, historical trend visualizations, and instant price-drop notifications to keep your restaurant competitive.
          </p>

          <div className="pt-4 space-y-3 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
              <span>Real-time competitor menu price tracking</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-blue-400 shrink-0" />
              <span>AI-powered margin & pricing suggestions</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-indigo-400 shrink-0" />
              <span>Multi-role access for Admin & Staff teams</span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-xs text-slate-500 border-t border-slate-800/80 pt-6">
          © 2026 PriceWatcher AI. All rights reserved.
        </div>
      </section>

      {/* Right Login Form Panel */}
      <section className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex items-center justify-center bg-slate-950">
        <div className="w-full max-w-md space-y-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-blue-400 transition-colors mb-6"
            >
              <ArrowLeft size={14} /> Back to Home
            </Link>

            <h2 className="text-3xl font-extrabold tracking-tight text-white">Sign In to Dashboard</h2>
            <p className="mt-2 text-sm text-slate-400">Enter your restaurant credentials to manage pricing</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 text-slate-500" size={18} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="you@restaurant.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 text-slate-500" size={18} />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 text-xs">
              <label className="inline-flex items-center gap-2 text-slate-400 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-800 bg-slate-900 text-blue-600 focus:ring-blue-500" />
                Remember me
              </label>
              <a href="#" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white font-semibold py-3.5 text-sm shadow-lg shadow-blue-600/25 transition-all hover:shadow-blue-600/40 hover:scale-[1.01] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-300">
                {error}
              </div>
            )}
          </form>

          <p className="text-xs text-center text-slate-400">
            Don&apos;t have an account yet?{' '}
            <Link to="/register" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
              Create an Account
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}

export default Login
