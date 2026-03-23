import { useState } from 'react'
import './App.css'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { Brain, Sparkles, Zap, Shield, Globe, Users, ChevronRight } from 'lucide-react'

function App() {
  const [view, setView] = useState('landing') // landing, login, dashboard
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)

  const handleLogin = (username, userRole) => {
    setUser(username)
    setRole(userRole)
    setView('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setRole(null)
    setView('landing')
  }

  if (view === 'dashboard') {
    return <Dashboard user={user} role={role} onLogout={handleLogout} />
  }

  if (view === 'login') {
    return <Login onLogin={handleLogin} />
  }

  // Landing Page Implementation
  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-cyan-500 selection:text-white">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-cyan-500" />
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">LearnAI</span>
          </div>
          <div className="flex space-x-4">
            <button onClick={() => setView('login')} className="px-4 py-2 text-slate-300 hover:text-white transition-colors">Sign In</button>
            <button onClick={() => setView('login')} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-colors">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4 mr-2" /> V3.0 is live with AI Tutor
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Unlock Your Potential with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">AI-Powered Learning</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Personalized adaptive learning paths, 24/7 AI tutoring, and real-time analytics to help you master any subject 30% faster.
        </p>
        <div className="flex justify-center gap-4">
          <button onClick={() => setView('login')} className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold text-lg flex items-center gap-2 transition-all transform hover:scale-105">
            Begin Your Journey <ChevronRight className="w-5 h-5" />
          </button>
          <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-lg border border-slate-700 transition-colors">
            View Demo
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-slate-950 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Adaptive Paths", desc: "Curriculum that evolves with your learning speed." },
              { icon: Users, title: "24/7 AI Tutor", desc: "Instant answers to your questions, any time of day." },
              { icon: Shield, title: "Verified Skills", desc: "Earn blockchain-verified certificates upon completion." },
              { icon: Globe, title: "Global Community", desc: "Connect with learners from over 120 countries." },
              { icon: Brain, title: "Smart Analytics", desc: "Visualize your knowledge gaps and strengths." },
              { icon: Sparkles, title: "Gamified Goals", desc: "Maintain streaks and earn rewards for consistency." },
            ].map((f, i) => (
              <div key={i} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-colors">
                <f.icon className="w-10 h-10 text-cyan-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="border-t border-slate-800 py-12 text-center text-slate-500">
        <p>&copy; 2024 LearnAI EdTech Solution. Built for the future.</p>
      </footer>
    </div>
  )
}

export default App
