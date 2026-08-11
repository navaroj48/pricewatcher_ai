import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { TrendingUp, Sparkles, CheckCircle2, ArrowLeft, Building, User, Mail, Lock } from 'lucide-react'

function Register() {
  const navigate = useNavigate()
  const [restaurantName, setRestaurantName] = useState('')
  const [ownerName, setOwnerName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccessMessage('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setIsSubmitting(true)

    try {
      await axios.post('http://localhost:5000/api/register', {
        restaurant_name: restaurantName,
        owner_name: ownerName,
        email,
        password,
      })

      setSuccessMessage('Account created successfully! Redirecting to login...')
      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (apiError) {
      setError(apiError?.response?.data?.error || 'Registration failed. Please try again.')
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
            <span>Start Your Free Restaurant Setup</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Transform Your Restaurant Pricing Today
          </h1>

          <p className="text-base text-slate-400 leading-relaxed">
            Join restaurant owners leveraging data-driven price tracking to protect margins, analyze competitor strategies, and boost dining profitability.
          </p>

          <div className="pt-4 space-y-3 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
              <span>Quick setup for multi-location restaurants</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-blue-400 shrink-0" />
              <span>Automated competitor price drop alerts</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-indigo-400 shrink-0" />
              <span>Complete historical trend analytics & reports</span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-xs text-slate-500 border-t border-slate-800/80 pt-6">
          © 2026 PriceWatcher AI. All rights reserved.
        </div>
      </section>

      {/* Right Register Form Panel */}
      <section className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex items-center justify-center bg-slate-950">
        <div className="w-full max-w-md space-y-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-blue-400 transition-colors mb-6"
            >
              <ArrowLeft size={14} /> Back to Home
            </Link>

            <h2 className="text-3xl font-extrabold tracking-tight text-white">Create Account</h2>
            <p className="mt-2 text-sm text-slate-400">Set up your workspace to start smarter pricing decisions</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="restaurantName" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Restaurant Name
              </label>
              <div className="relative">
                <Building className="absolute left-3.5 top-3.5 text-slate-500" size={18} />
                <input
                  id="restaurantName"
                  type="text"
                  value={restaurantName}
                  onChange={(event) => setRestaurantName(event.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g. Royal Spice Bistro"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="ownerName" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Owner / Manager Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 text-slate-500" size={18} />
                <input
                  id="ownerName"
                  type="text"
                  value={ownerName}
                  onChange={(event) => setOwnerName(event.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g. Navaroj Reddy"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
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
              <label htmlFor="password" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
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

            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 text-slate-500" size={18} />
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white font-semibold py-3.5 text-sm shadow-lg shadow-blue-600/25 transition-all hover:shadow-blue-600/40 hover:scale-[1.01] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {isSubmitting ? 'Creating Account...' : 'Create Free Account'}
            </button>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-300">
                {error}
              </div>
            )}
            {successMessage && (
              <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-xs text-emerald-300">
                {successMessage}
              </div>
            )}
          </form>

          <p className="text-xs text-center text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}

export default Register
