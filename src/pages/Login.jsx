import React, { useState } from 'react'
import { Brain, GraduationCap, Users, Building2, ArrowRight } from 'lucide-react'

function Login({ onLogin }) {
  const [role, setRole] = useState('student')
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) {
      // Pass both name and role to the parent component
      onLogin(name, role)
    }
  }

  const roles = [
    { id: 'student', label: 'Student', icon: GraduationCap },
    { id: 'teacher', label: 'Teacher', icon: Users },
    { id: 'institute', label: 'Institute', icon: Building2 }
  ]

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 w-full max-w-md shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        
        <div className="flex flex-col items-center mb-8 relative z-10">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mb-4 border border-cyan-500/20">
            <Brain className="w-10 h-10 text-cyan-400" />
          </div>
          <h2 className="text-3xl font-bold text-white text-center">Welcome Back</h2>
          <p className="text-slate-400 mt-2">Select your role to continue</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8 relative z-10">
          {roles.map((r) => {
            const Icon = r.icon
            const isActive = role === r.id
            return (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400 ring-1 ring-cyan-500/50 shadow-lg shadow-cyan-900/20'
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <Icon className={`w-6 h-6 mb-2 ${isActive ? 'scale-110' : ''} transition-transform`} />
                <span className="text-xs font-medium">{r.label}</span>
              </button>
            )
          })}
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="block text-slate-300 text-sm font-medium ml-1">
              {role === 'institute' ? 'Institution Name' : 'Full Name'}
            </label>
            <input 
              type="text" 
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
              placeholder={role === 'institute' ? "Enter institution name" : "Enter your full name"}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-cyan-900/20 flex items-center justify-center gap-2 group">
            <span>Continue to Dashboard</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
