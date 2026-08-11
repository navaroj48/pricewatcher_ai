import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts'
import { 
  TrendingUp, 
  Sparkles, 
  ShieldCheck, 
  BarChart3, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  Utensils,
  Globe,
  Award,
  Zap,
  Sliders,
  PieChart,
  ChevronDown
} from 'lucide-react'

function Landing() {
  const navigate = useNavigate()
  const [selectedDish, setSelectedDish] = useState('Butter Chicken')
  const [targetAdjustment, setTargetAdjustment] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  const mockDishes = {
    'Butter Chicken': {
      ourPrice: 350,
      category: 'Main Course',
      historyData: [
        { day: 'Mon', OurPrice: 350, CompetitorAvg: 338 },
        { day: 'Tue', OurPrice: 350, CompetitorAvg: 335 },
        { day: 'Wed', OurPrice: 350, CompetitorAvg: 330 },
        { day: 'Thu', OurPrice: 350, CompetitorAvg: 332 },
        { day: 'Fri', OurPrice: 350, CompetitorAvg: 328 },
        { day: 'Sat', OurPrice: 350, CompetitorAvg: 334 },
        { day: 'Sun', OurPrice: 350, CompetitorAvg: 331 },
      ],
      recommendation: 'Market average is ₹331.50. Adjusting price to ₹335 optimizes volume while retaining strong profit margins.'
    },
    'Chicken Biryani': {
      ourPrice: 320,
      category: 'Biryani / Rice',
      historyData: [
        { day: 'Mon', OurPrice: 320, CompetitorAvg: 318 },
        { day: 'Tue', OurPrice: 320, CompetitorAvg: 315 },
        { day: 'Wed', OurPrice: 320, CompetitorAvg: 312 },
        { day: 'Thu', OurPrice: 320, CompetitorAvg: 314 },
        { day: 'Fri', OurPrice: 320, CompetitorAvg: 310 },
        { day: 'Sat', OurPrice: 320, CompetitorAvg: 316 },
        { day: 'Sun', OurPrice: 320, CompetitorAvg: 312 },
      ],
      recommendation: 'Your price is highly competitive. Maintain ₹320 or create a premium combo bundle to increase ticket value.'
    },
    'Margherita Pizza': {
      ourPrice: 299,
      category: 'Gourmet Pizza',
      historyData: [
        { day: 'Mon', OurPrice: 299, CompetitorAvg: 288 },
        { day: 'Tue', OurPrice: 299, CompetitorAvg: 285 },
        { day: 'Wed', OurPrice: 299, CompetitorAvg: 282 },
        { day: 'Thu', OurPrice: 299, CompetitorAvg: 284 },
        { day: 'Fri', OurPrice: 299, CompetitorAvg: 279 },
        { day: 'Sat', OurPrice: 299, CompetitorAvg: 286 },
        { day: 'Sun', OurPrice: 299, CompetitorAvg: 281 },
      ],
      recommendation: 'Competitors average ₹281.50. Consider a promotional pricing drop to ₹285 during weekday lunch specials.'
    },
    'Veg Fried Rice': {
      ourPrice: 220,
      category: 'Chinese / Asian',
      historyData: [
        { day: 'Mon', OurPrice: 220, CompetitorAvg: 224 },
        { day: 'Tue', OurPrice: 220, CompetitorAvg: 221 },
        { day: 'Wed', OurPrice: 220, CompetitorAvg: 219 },
        { day: 'Thu', OurPrice: 220, CompetitorAvg: 222 },
        { day: 'Fri', OurPrice: 220, CompetitorAvg: 218 },
        { day: 'Sat', OurPrice: 220, CompetitorAvg: 225 },
        { day: 'Sun', OurPrice: 220, CompetitorAvg: 221 },
      ],
      recommendation: 'Your pricing sits perfectly at market equilibrium. Excellent positioning for steady demand.'
    }
  }

  const activeDishData = mockDishes[selectedDish]
  const competitorAvg = Math.round(
    activeDishData.historyData[activeDishData.historyData.length - 1].CompetitorAvg
  )

  const simulatedPrice = Math.max(100, Math.round(activeDishData.ourPrice * (1 + targetAdjustment / 100)))
  const simulatedMarginDiff = ((simulatedPrice - competitorAvg) / competitorAvg * 100).toFixed(1)

  const faqs = [
    {
      q: 'How does PriceWatcher AI track competitor prices?',
      a: 'PriceWatcher AI uses automated scraper modules to monitor competitor restaurant sites and menus, extracting prices continuously and storing historical snapshots in a relational database.'
    },
    {
      q: 'Can I monitor multiple competitor locations?',
      a: 'Yes! You can register multiple local competitor sites, track individual menu item prices, and view consolidated market benchmarks side by side.'
    },
    {
      q: 'What triggers a price alert?',
      a: 'Whenever a competitor drops their price below your current dish price or makes a significant price cut, PriceWatcher AI generates instant notifications in your dashboard.'
    },
    {
      q: 'Is there multi-role support for team members?',
      a: 'Yes! The platform includes JWT authentication with role-based access control for Admins (who manage staff, settings, and competitors) and Staff members.'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white font-sans overflow-x-hidden">
      {/* Dynamic Ambient Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px]" />
        <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[140px]" />
      </div>

      {/* Header Navigation Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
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
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#hero" className="hover:text-blue-400 transition-colors">
              Overview
            </a>
            <a href="#interactive-chart" className="hover:text-blue-400 transition-colors">
              Live Chart
            </a>
            <a href="#simulator" className="hover:text-blue-400 transition-colors">
              Profit Simulator
            </a>
            <a href="#features" className="hover:text-blue-400 transition-colors">
              Features
            </a>
            <a href="#faq" className="hover:text-blue-400 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white font-medium text-sm shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative z-10 pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-blue-500/30 text-blue-400 text-xs font-semibold shadow-inner">
            <Sparkles size={14} className="text-blue-400 animate-pulse" />
            <span>AI-Driven Restaurant Pricing & Competitor Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.12] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Maximize Restaurant Margins with Intelligent Competitor Tracking
          </h1>

          <p className="text-base sm:text-xl text-slate-400 leading-relaxed font-normal">
            Track nearby competitor menus in real time, analyze price fluctuations with interactive trend charts, receive automated price-drop alerts, and optimize profit margins.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white font-semibold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Explore Live Dashboard</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#interactive-chart"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 font-semibold text-base hover:bg-slate-850 hover:border-slate-700 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <span>View Live Chart Preview</span>
              <ChevronRight size={18} className="text-slate-400" />
            </a>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-8 text-xs font-medium text-slate-400 border-t border-slate-800/80">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" /> Continuous Competitor Scraping
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-blue-400" /> Interactive Recharts Analytics
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-indigo-400" /> Dynamic Price Drop Alerts
            </span>
          </div>
        </div>
      </section>

      {/* Restaurant Partners Ribbon */}
      <section className="py-8 border-y border-slate-800/60 bg-slate-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Empowering Modern Dining & Restaurant Chains
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75">
            <div className="flex items-center gap-2 text-slate-300 font-bold text-base hover:opacity-100 transition-opacity">
              <Utensils size={18} className="text-blue-400" /> UrbanEats Grill
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-bold text-base hover:opacity-100 transition-opacity">
              <Globe size={18} className="text-indigo-400" /> MetroBites Kitchen
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-bold text-base hover:opacity-100 transition-opacity">
              <Zap size={18} className="text-cyan-400" /> FlavorFleet Express
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-bold text-base hover:opacity-100 transition-opacity">
              <Award size={18} className="text-purple-400" /> CitySpoon Bistro
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-bold text-base hover:opacity-100 transition-opacity">
              <Sliders size={18} className="text-emerald-400" /> DineDash Hub
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Recharts Live Chart Section */}
      <section id="interactive-chart" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">Real-Time Data Visualization</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
            Live Competitor Price History Chart
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Select a dish below to view historical price comparison trends mapped across the week.
          </p>
        </div>

        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 shadow-2xl p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
              {Object.keys(mockDishes).map((dish) => (
                <button
                  key={dish}
                  onClick={() => setSelectedDish(dish)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                    selectedDish === dish
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30 scale-[1.02]'
                      : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {dish}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-blue-500" /> Our Price (₹{activeDishData.ourPrice})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-400" /> Market Avg (₹{competitorAvg})
              </span>
            </div>
          </div>

          <div className="mt-6 h-72 sm:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeDishData.historyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="ourPriceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="compPriceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} domain={['dataMin - 20', 'dataMax + 20']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ fontSize: '13px' }}
                />
                <Area type="monotone" dataKey="OurPrice" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#ourPriceGrad)" />
                <Area type="monotone" dataKey="CompetitorAvg" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#compPriceGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                <Sparkles size={18} />
              </div>
              <div>
                <span className="font-bold text-white block">AI Pricing Benchmark</span>
                <p className="text-slate-400">{activeDishData.recommendation}</p>
              </div>
            </div>
            <Link to="/register" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold whitespace-nowrap hover:bg-blue-500 transition-colors">
              Access Full Analytics
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Margin Adjustment Simulator Section */}
      <section id="simulator" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Interactive Calculator</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
            Dynamic Price Adjustment Simulator
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Test how menu price adjustments shift your market positioning against competitor averages.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
            <div>
              <label className="text-sm font-semibold text-slate-300 block mb-2">
                Simulated Price Adjustment: <span className="text-blue-400 font-bold">{targetAdjustment > 0 ? `+${targetAdjustment}%` : `${targetAdjustment}%`}</span>
              </label>
              <input
                type="range"
                min="-20"
                max="20"
                value={targetAdjustment}
                onChange={(e) => setTargetAdjustment(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                <span>-20% (Discount)</span>
                <span>0% (Current)</span>
                <span>+20% (Premium)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-xs text-slate-400">Current Base Price</span>
                <p className="text-2xl font-bold text-white mt-1">₹{activeDishData.ourPrice}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-xs text-slate-400">Simulated Price</span>
                <p className="text-2xl font-bold text-blue-400 mt-1">₹{simulatedPrice}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-sm">
              <span className="text-slate-400">Market Price Gap vs Competitors</span>
              <span className={`font-bold ${Number(simulatedMarginDiff) > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {Number(simulatedMarginDiff) > 0 ? `+${simulatedMarginDiff}% (Premium)` : `${simulatedMarginDiff}% (Competitive)`}
              </span>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-950/40 via-indigo-950/30 to-slate-900 border border-blue-500/20 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <PieChart size={20} className="text-blue-400" /> Estimated Market Impact
            </h3>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Order Volume Elasticity</strong>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {targetAdjustment < 0 
                      ? 'Lowering price is estimated to increase order conversion by +12% during peak dining hours.'
                      : targetAdjustment > 0
                      ? 'Increasing price yields higher profit per dish with minimal drop in brand loyalists.'
                      : 'Current price maintains steady baseline demand.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <ShieldCheck size={18} className="text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Automated Guardrails</strong>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Real-time alerts prevent your menu prices from dropping below minimum food cost thresholds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">Capabilities</span>
          <h2 className="text-3xl font-bold tracking-tight text-white mt-2">
            Engineered for Modern Restaurant Operations
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Everything required to manage competitor monitoring and optimize menu profitability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/40 hover:bg-slate-900 transition-all duration-300 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
              <BarChart3 size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">Competitor Price Scraping</h3>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              Automated data extraction continuously monitors competitor menus, fetching item costs and aggregating real-time price benchmarks.
            </p>
          </div>

          <div className="group p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-indigo-500/40 hover:bg-slate-900 transition-all duration-300 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">Historical Trend Analytics</h3>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              Track price fluctuations over days and months with rich interactive charts to spot seasonal patterns and competitor discounting.
            </p>
          </div>

          <div className="group p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-900 transition-all duration-300 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">Role-Based Access Control</h3>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              Granular permission levels for Admins and Staff members, ensuring secure data management and team collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-slate-800/80">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">Questions & Answers</span>
          <h2 className="text-3xl font-bold tracking-tight text-white mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between font-semibold text-white text-base hover:text-blue-400 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`text-slate-400 transition-transform duration-300 ${openFaq === index ? 'rotate-180 text-blue-400' : ''}`}
                />
              </button>
              {openFaq === index && (
                <div className="px-6 pb-6 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-blue-900/70 via-indigo-900/60 to-slate-900 border border-blue-500/30 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <h3 className="text-3xl font-extrabold text-white">
              Ready to Upgrade Your Menu Pricing Strategy?
            </h3>
            <p className="text-base text-slate-300 leading-relaxed">
              Join restaurant managers leveraging PriceWatcher AI to analyze market trends and stay ahead of local competition.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
            <Link
              to="/register"
              className="px-7 py-4 rounded-xl bg-white text-slate-950 font-bold text-sm text-center shadow-xl hover:bg-slate-100 transition-all hover:scale-105"
            >
              Get Started Free
            </Link>
            <Link
              to="/login"
              className="px-7 py-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-white font-semibold text-sm text-center border border-slate-700 transition-all"
            >
              Sign In to App
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-12 px-4 sm:px-6 lg:px-8 text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              PW
            </div>
            <span className="font-bold text-white text-base">PriceWatcher AI</span>
          </div>

          <p className="text-center text-xs text-slate-500">
            © 2026 PriceWatcher AI. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <a href="#hero" className="hover:text-white transition-colors">Overview</a>
            <a href="#interactive-chart" className="hover:text-white transition-colors">Live Chart</a>
            <a href="#simulator" className="hover:text-white transition-colors">Simulator</a>
            <Link to="/login" className="hover:text-white transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
