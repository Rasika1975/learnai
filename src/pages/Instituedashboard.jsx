'use client'

import { useState } from 'react'
import { BarChart3, Users, BookOpen, TrendingUp, LogOut, Menu, AlertCircle } from 'lucide-react'
import Sidebar from '../components/Sidebar'

// --- Internal Sub-Components ---
const DashboardHeader = ({ institutionName }) => (
  <div className="bg-slate-900 border-b border-slate-800 p-6">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-white">{institutionName}</h1>
        <p className="text-slate-400 mt-1">Manage schools, teachers, and track institution-wide performance</p>
      </div>
    </div>
  </div>
);

export function InstitutionDashboard({ institutionName, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview')

  const schools = [
    { id: 1, name: 'Central High School', teachers: 45, students: 1250, avgScore: 82, curriculum: 'CBSE' },
    { id: 2, name: 'East Valley Academy', teachers: 38, students: 980, avgScore: 79, curriculum: 'ICSE' },
    { id: 3, name: 'North Star Learning Centre', teachers: 25, students: 650, avgScore: 85, curriculum: 'State Board' },
  ]

  const teachers = [
    { id: 1, school: 'Central High School', name: 'Dr. Ramesh Kumar', subject: 'Mathematics', rating: 4.8, studentCount: 120 },
    { id: 2, school: 'Central High School', name: 'Ms. Priya Sharma', subject: 'Physics', rating: 4.7, studentCount: 105 },
    { id: 3, school: 'East Valley Academy', name: 'Mr. Vikram Patel', subject: 'Chemistry', rating: 4.6, studentCount: 98 },
  ]

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'schools', label: 'Schools', icon: BookOpen },
    { id: 'teachers', label: 'Teachers', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <Sidebar 
        title={institutionName || "Institution"}
        menuItems={menuItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={onLogout}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto h-screen">
        {/* Header */}
        <DashboardHeader institutionName={institutionName} />

        {/* Content */}
        <div className="p-6 max-w-7xl mx-auto">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="text-slate-400 text-sm font-medium">Total Schools</div>
                  <div className="text-4xl font-bold text-white mt-2">3</div>
                  <p className="text-slate-400 text-xs mt-2">Active institutions</p>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="text-slate-400 text-sm font-medium">Total Students</div>
                  <div className="text-4xl font-bold text-amber-400 mt-2">2,880</div>
                  <p className="text-slate-400 text-xs mt-2">Across all schools</p>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="text-slate-400 text-sm font-medium">Total Teachers</div>
                  <div className="text-4xl font-bold text-emerald-400 mt-2">108</div>
                  <p className="text-slate-400 text-xs mt-2">Faculty members</p>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="text-slate-400 text-sm font-medium">Cost Savings</div>
                  <div className="text-4xl font-bold text-emerald-400 mt-2">76%</div>
                  <p className="text-slate-400 text-xs mt-2">vs Traditional methods</p>
                </div>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h2 className="text-xl font-bold text-white mb-4">Key Metrics</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-white font-semibold mb-3">Learning Outcomes</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Course Completion</span>
                        <span className="text-amber-400 font-bold">85%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-amber-400 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Student Engagement</span>
                        <span className="text-cyan-400 font-bold">78%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-cyan-400 h-2 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-3">Operational Efficiency</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Admin Time Saved</span>
                        <span className="text-emerald-400 font-bold">40 hrs/week</span>
                      </div>
                      <p className="text-xs text-slate-400">Via automated grading & reporting</p>
                    </div>
                    <div className="space-y-2 mt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Teacher Productivity</span>
                        <span className="text-emerald-400 font-bold">+35%</span>
                      </div>
                      <p className="text-xs text-slate-400">With AI-assisted lesson planning</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alerts */}
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-white font-semibold">Action Required</h3>
                    <p className="text-amber-200 text-sm mt-1">12 teachers need training on new platform features</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Schools Tab */}
          {activeTab === 'schools' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Managed Schools</h2>
                <button className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-lg font-medium transition-colors">Add New School</button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {schools.map((school) => (
                  <div key={school.id} className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-amber-500/50 transition">
                    <h3 className="text-xl font-bold text-white mb-4">{school.name}</h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-slate-700/50 p-3 rounded">
                        <p className="text-slate-400 text-xs mb-1">Teachers</p>
                        <p className="text-lg font-bold text-white">{school.teachers}</p>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded">
                        <p className="text-slate-400 text-xs mb-1">Students</p>
                        <p className="text-lg font-bold text-amber-400">{school.students}</p>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded">
                        <p className="text-slate-400 text-xs mb-1">Avg Score</p>
                        <p className="text-lg font-bold text-emerald-400">{school.avgScore}%</p>
                      </div>
                      <div className="bg-slate-700/50 p-3 rounded">
                        <p className="text-slate-400 text-xs mb-1">Curriculum</p>
                        <p className="text-lg font-bold text-cyan-400">{school.curriculum}</p>
                      </div>
                    </div>
                    <button className="w-full bg-slate-700 hover:bg-slate-600 text-slate-200 py-2 rounded-lg transition-colors">View Details</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Teachers Tab */}
          {activeTab === 'teachers' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Faculty Management</h2>
                <button className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-lg font-medium transition-colors">Add Teacher</button>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-slate-700">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Teacher Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">School</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Subject</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Students</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {teachers.map((teacher) => (
                      <tr key={teacher.id} className="hover:bg-slate-700/50 transition">
                        <td className="px-6 py-4 text-sm text-white">{teacher.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-300">{teacher.school}</td>
                        <td className="px-6 py-4 text-sm text-slate-300">{teacher.subject}</td>
                        <td className="px-6 py-4 text-sm text-slate-300">{teacher.studentCount}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-amber-400 font-bold">{teacher.rating}</span>
                            <span className="text-slate-400">{'⭐'.repeat(Math.floor(teacher.rating))}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Institution Analytics</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <h3 className="text-white font-bold mb-4">Performance by Subject</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300">Mathematics</span>
                        <span className="text-cyan-400 font-bold">85%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-cyan-400 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300">Science</span>
                        <span className="text-emerald-400 font-bold">82%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-emerald-400 h-2 rounded-full" style={{ width: '82%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300">English</span>
                        <span className="text-amber-400 font-bold">79%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-amber-400 h-2 rounded-full" style={{ width: '79%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <h3 className="text-white font-bold mb-4">ROI Metrics</h3>
                  <div className="space-y-4">
                    <div className="bg-slate-700/50 p-3 rounded">
                      <p className="text-slate-400 text-xs mb-1">Cost Per Student (Annual)</p>
                      <p className="text-2xl font-bold text-cyan-400">₹1,200</p>
                      <p className="text-xs text-slate-400 mt-1">76% reduction in costs</p>
                    </div>
                    <div className="bg-slate-700/50 p-3 rounded">
                      <p className="text-slate-400 text-xs mb-1">Teacher Efficiency Gain</p>
                      <p className="text-2xl font-bold text-emerald-400">+42%</p>
                      <p className="text-xs text-slate-400 mt-1">Time saved on admin tasks</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h3 className="text-white font-bold mb-4">Student Success Stories</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex gap-3">
                    <span className="text-emerald-400 font-bold">↑</span>
                    <span>38% improvement in students' competitive exam scores</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-400 font-bold">↑</span>
                    <span>92% student retention rate vs 78% industry average</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-400 font-bold">↑</span>
                    <span>65% of students recommend platform to peers</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-400 font-bold">↑</span>
                    <span>1,200+ students improved grades by 2+ points</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
