'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  LogOut, Book, TrendingUp, Award, MessageSquare, Settings,
  Search, Bell, Clock, Star, PlayCircle, CheckCircle2, ChevronRight,
  Send, X, Bot, User, Briefcase, Globe, Activity, Trophy, Target, Map, Sparkles
} from 'lucide-react'
import Sidebar from '../components/Sidebar'

// --- Internal Sub-Components (No external imports needed) ---

const DashboardHeader = ({ userName, onLogout }) => (
  <header className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-10">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <h1 className="text-xl font-bold text-white md:hidden">LearnAI</h1>
      <div className="flex-1 max-w-xl mx-4 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search courses, skills, or topics..." 
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-white">{userName || 'Student'}</p>
            <p className="text-xs text-slate-400">Pro Plan</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold">
            {(userName?.[0] || 'S').toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  </header>
);

const CourseCards = () => {
  const courses = [
    { id: 1, title: 'Advanced React Patterns', instructor: 'Sarah Drasner', duration: '4h 30m', rating: 4.9, progress: 65, category: 'Development' },
    { id: 2, title: 'AI for Developers', instructor: 'Andrew Ng', duration: '6h 15m', rating: 4.8, progress: 32, category: 'AI/ML' },
    { id: 3, title: 'System Design Interview', instructor: 'Alex Xu', duration: '8h 45m', rating: 4.9, progress: 10, category: 'Architecture' },
    { id: 4, title: 'CSS Animations Mastery', instructor: 'Josh Comeau', duration: '3h 20m', rating: 4.7, progress: 0, category: 'Design' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Your Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-colors group">
            <div className="h-40 bg-slate-700 relative overflow-hidden group">
              <div className={`absolute inset-0 bg-gradient-to-br from-cyan-900 to-blue-900 opacity-60`}></div>
              <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-white flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" /> {course.rating}
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                  <PlayCircle className="w-6 h-6 text-slate-900 fill-slate-900" />
                </button>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-white text-lg mb-1 line-clamp-1">{course.title}</h3>
              <p className="text-slate-400 text-sm mb-4">{course.instructor}</p>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                <span>{course.progress}% Complete</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-1.5 mb-4">
                <div className="bg-cyan-500 h-1.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
              </div>
              <button className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors">
                {course.progress > 0 ? 'Continue Learning' : 'Start Course'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatsAndSkills = () => (
  <div className="grid md:grid-cols-2 gap-8">
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white">Progress</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl">
          <div className="text-slate-400 text-xs mb-1">Weekly Activity</div>
          <div className="text-2xl font-bold text-white">12.5 hrs</div>
        </div>
        <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl">
          <div className="text-slate-400 text-xs mb-1">Streak</div>
          <div className="text-2xl font-bold text-white">7 Days</div>
        </div>
      </div>
    </div>
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white">Skills</h3>
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-4">
        {[{n:'JavaScript',v:85},{n:'React',v:78},{n:'Python',v:45}].map(s=>(
          <div key={s.n}>
            <div className="flex justify-between text-sm mb-1"><span className="text-white">{s.n}</span><span className="text-slate-400">{s.v}%</span></div>
            <div className="w-full bg-slate-700 rounded-full h-2"><div className="bg-cyan-500 h-2 rounded-full" style={{width:`${s.v}%`}}></div></div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const AITutorChat = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi there! I'm your AI Tutor. 🤖\nI can help you with course concepts, homework, or career advice. What's on your mind?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  const scrollToBottom = () => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(p => [...p, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      setMessages(p => [...p, { role: 'assistant', content: "That's a great question! Here's what I think: \n\nBased on your current progress in React, you might want to focus on 'Hooks' and 'State Management'. These are crucial for building dynamic applications." }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-slate-900 border border-cyan-500/50 rounded-2xl shadow-2xl shadow-cyan-900/20 flex flex-col z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-4 flex justify-between items-center">
        <div className="font-bold text-white flex items-center gap-2">
          <div className="bg-white/20 p-1.5 rounded-lg">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="block text-sm">AI Personal Tutor</span>
            <span className="block text-[10px] text-cyan-100 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Online
            </span>
          </div>
        </div>
        <button onClick={onClose} className="text-white/80 hover:text-white hover:bg-white/10 p-1 rounded transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/50">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 border border-cyan-400/30">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            
            <div 
              className={`p-3.5 rounded-2xl text-sm max-w-[80%] shadow-sm ${
                m.role === 'user' 
                  ? 'bg-slate-800 text-slate-100 rounded-tr-none border border-slate-700' 
                  : 'bg-cyan-950/30 text-cyan-50 border border-cyan-500/20 rounded-tl-none'
              }`}
            >
              {m.content.split('\n').map((line, j) => (
                <p key={j} className={j > 0 ? 'mt-2' : ''}>{line}</p>
              ))}
            </div>

            {m.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0 border border-slate-600">
                <User className="w-4 h-4 text-slate-300" />
              </div>
            )}
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 border border-cyan-400/30">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-cyan-950/30 border border-cyan-500/20 rounded-2xl rounded-tl-none p-4 flex items-center gap-1.5 h-10">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-slate-500" 
          placeholder="Ask me anything..."
        />
        <button 
          type="submit" 
          disabled={!input.trim()}
          className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white p-2.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-cyan-900/20"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

const CareerGuidance = () => {
  const careers = [
    {
      role: 'Frontend Developer',
      match: 92,
      salary: '$85k - $140k',
      growth: '+22%',
      skills: ['React', 'JavaScript', 'CSS'],
      missing: ['TypeScript', 'Testing'],
    },
    {
      role: 'Full Stack Engineer',
      match: 78,
      salary: '$95k - $160k',
      growth: '+18%',
      skills: ['Node.js', 'API Design'],
      missing: ['SQL', 'Docker', 'AWS'],
    },
    {
      role: 'UI/UX Engineer',
      match: 65,
      salary: '$80k - $135k',
      growth: '+15%',
      skills: ['Frontend', 'Design'],
      missing: ['Figma', 'User Research'],
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Career Path Analysis</h2>
        <p className="text-slate-400 mb-6">Based on your learning patterns and skill proficiency, here are the roles you're best suited for.</p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {careers.map((career, idx) => (
            <div key={idx} className="bg-slate-700/30 border border-slate-700 rounded-lg p-5 hover:border-cyan-500/50 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <Briefcase className="w-6 h-6 text-blue-400" />
                </div>
                <span className={`text-sm font-bold px-2 py-1 rounded ${
                  career.match >= 90 ? 'bg-emerald-500/10 text-emerald-400' : 
                  career.match >= 75 ? 'bg-yellow-500/10 text-yellow-400' : 
                  'bg-slate-700 text-slate-400'
                }`}>
                  {career.match}% Match
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-1">{career.role}</h3>
              <div className="flex gap-4 text-xs text-slate-400 mb-4">
                <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> Remote/Hybrid</span>
                <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3 text-emerald-400" /> {career.growth}</span>
              </div>
              
              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Est. Salary Range</p>
                  <p className="text-sm font-medium text-slate-200">{career.salary}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Skills You Have</p>
                  <div className="flex flex-wrap gap-1">
                    {career.skills.map(s => (
                      <span key={s} className="text-xs bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Skills To Learn</p>
                  <div className="flex flex-wrap gap-1">
                    {career.missing.map(s => (
                      <span key={s} className="text-xs bg-slate-700 text-slate-400 px-1.5 py-0.5 rounded border border-slate-600">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <button className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors">
                View Career Roadmap
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-indigo-700">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Not sure which path to take?</h3>
          <p className="text-indigo-200 max-w-xl">
            Our AI career counselor can analyze your background and interests to generate a personalized learning roadmap for 2024.
          </p>
        </div>
        <button className="bg-white text-indigo-900 px-6 py-3 rounded-lg font-bold hover:bg-indigo-50 transition-colors flex items-center gap-2">
          <Map className="w-5 h-5" />
          Generate Roadmap
        </button>
      </div>
    </div>
  );
};

export function LearningDashboard({ userName, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [tutorOpen, setTutorOpen] = useState(false)

  // Define menu items for Sidebar
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'courses', label: 'Courses', icon: Book },
    { id: 'progress', label: 'Progress', icon: Award },
    { id: 'career', label: 'Career', icon: Settings }, // Using Settings icon as placeholder for Career
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <Sidebar 
        title="Student Portal"
        menuItems={menuItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={onLogout}
      />
      
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto h-screen">
        <DashboardHeader userName={userName} onLogout={onLogout} />
        
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setTutorOpen(!tutorOpen)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all shadow-lg hover:shadow-cyan-500/20 whitespace-nowrap ${
                tutorOpen
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border border-transparent'
                  : 'bg-slate-800 text-cyan-400 border border-cyan-500/30 hover:border-cyan-500 hover:bg-slate-700'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              AI Tutor
            </button>
          </div>

          {/* Content Sections */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Welcome back, {userName}!</h2>
                <p className="text-slate-300">You're on a 7-day learning streak. Keep it up! 🔥</p>
              </div>
              <StatsAndSkills />
            </div>
          )}

          {activeTab === 'courses' && <CourseCards />}

          {activeTab === 'career' && <CareerGuidance />}

          {activeTab === 'progress' && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Learning Analytics</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300 font-medium">Mathematics</span>
                      <span className="text-cyan-400 font-bold">78%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300 font-medium">Physics</span>
                      <span className="text-cyan-400 font-bold">65%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300 font-medium">Chemistry</span>
                      <span className="text-cyan-400 font-bold">82%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Total Learning Time</div>
                    <div className="text-3xl font-bold text-cyan-400">42 hrs</div>
                    <div className="text-xs text-slate-500 mt-2">This week</div>
                  </div>
                  <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Courses Completed</div>
                    <div className="text-3xl font-bold text-cyan-400">8</div>
                    <div className="text-xs text-slate-500 mt-2">Out of 12 enrolled</div>
                  </div>
                  <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Average Accuracy</div>
                    <div className="text-3xl font-bold text-cyan-400">87%</div>
                    <div className="text-xs text-slate-500 mt-2">On quizzes</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Tutor Chat */}
      {tutorOpen && <AITutorChat onClose={() => setTutorOpen(false)} />}
    </div>
  )
}
