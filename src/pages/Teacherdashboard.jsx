'use client'

import { useState } from 'react'
import { BookOpen, BarChart3, Users, FileText, Clock, AlertTriangle } from 'lucide-react'
import Sidebar from '../components/Sidebar'

// --- Internal Sub-Components ---
const DashboardHeader = ({ userName }) => (
  <div className="bg-slate-900 border-b border-slate-800 p-6">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome back, {userName}!</h1>
        <p className="text-slate-400 mt-1">Manage your classes and track student progress</p>
      </div>
    </div>
  </div>
);

export function TeacherDashboard({ userName, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview')

  const classes = [
    { id: 1, name: 'Mathematics 10-A', students: 35, avgScore: 78, completion: 65 },
    { id: 2, name: 'Physics 10-B', students: 32, avgScore: 82, completion: 72 },
    { id: 3, name: 'Chemistry 10-C', students: 38, avgScore: 75, completion: 58 },
  ]

  const students = [
    { id: 1, name: 'Aarav Kumar', class: 'Math 10-A', progress: 78, status: 'On Track', attendance: 95 },
    { id: 2, name: 'Priya Singh', class: 'Math 10-A', progress: 92, status: 'Excellent', attendance: 100 },
    { id: 3, name: 'Rohan Patel', class: 'Math 10-A', progress: 45, status: 'Needs Help', attendance: 75 },
    { id: 4, name: 'Anaya Sharma', class: 'Physics 10-B', progress: 88, status: 'Excellent', attendance: 98 },
    { id: 5, name: 'Vikram Joshi', class: 'Physics 10-B', progress: 52, status: 'Needs Help', attendance: 82 },
  ]

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'classes', label: 'My Classes', icon: BookOpen },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'assessments', label: 'Assessments', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <Sidebar 
        title="Teacher Portal"
        menuItems={menuItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={onLogout}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto h-screen">
        {/* Header */}
        <DashboardHeader userName={userName} />

        {/* Content */}
        <div className="p-6 max-w-7xl mx-auto">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="text-slate-400 text-sm font-medium">Total Classes</div>
                  <div className="text-4xl font-bold text-white mt-2">3</div>
                  <p className="text-slate-400 text-xs mt-2">Active courses</p>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="text-slate-400 text-sm font-medium">Total Students</div>
                  <div className="text-4xl font-bold text-cyan-400 mt-2">105</div>
                  <p className="text-slate-400 text-xs mt-2">Enrolled students</p>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="text-slate-400 text-sm font-medium">Time Saved</div>
                  <div className="text-4xl font-bold text-emerald-400 mt-2">40h</div>
                  <p className="text-slate-400 text-xs mt-2">Per week (Admin tasks)</p>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                  <div className="text-slate-400 text-sm font-medium">Students Needing Help</div>
                  <div className="text-4xl font-bold text-amber-400 mt-2">12</div>
                  <p className="text-slate-400 text-xs mt-2">Require intervention</p>
                </div>
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <h2 className="text-xl font-bold text-white mb-4">Your Classes</h2>
                <div className="space-y-4">
                  {classes.map((cls) => (
                    <div key={cls.id} className="bg-slate-700/50 p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-bold text-white">{cls.name}</h3>
                          <p className="text-slate-400 text-sm">{cls.students} students enrolled</p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-medium">Active</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-slate-400 text-xs mb-1">Avg Score</p>
                          <p className="text-lg font-bold text-emerald-400">{cls.avgScore}%</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs mb-1">Course Completion</p>
                          <div className="w-full bg-slate-600 rounded-full h-2">
                            <div className="bg-cyan-400 h-2 rounded-full" style={{ width: `${cls.completion}%` }}></div>
                          </div>
                          <p className="text-sm font-medium text-slate-300 mt-1">{cls.completion}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* At-Risk Alerts */}
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-white font-semibold">At-Risk Alerts</h3>
                    <p className="text-amber-200 text-sm mt-1">3 students in Mathematics 10-A have dropped below 50% participation this week.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Classes Tab */}
          {activeTab === 'classes' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">My Classes</h2>
                <button className="bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded-lg font-medium transition-colors">
                  Create New Class
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {classes.map((cls) => (
                  <div key={cls.id} className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition">
                    <h3 className="text-xl font-bold text-white mb-2">{cls.name}</h3>
                    <div className="space-y-2 text-slate-300 mb-4">
                      <p>Students: {cls.students}</p>
                      <p>Avg Score: {cls.avgScore}%</p>
                      <p>Completion: {cls.completion}%</p>
                    </div>
                    <button className="w-full bg-slate-700 hover:bg-slate-600 text-slate-200 py-2 rounded-lg transition-colors">Manage Class</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Student Progress</h2>
              <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-slate-700">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Student Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Class</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Progress</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">Attendance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-700/50 transition">
                        <td className="px-6 py-4 text-sm text-white">{student.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-300">{student.class}</td>
                        <td className="px-6 py-4">
                          <div className="w-24 bg-slate-700 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                student.progress >= 80 ? 'bg-emerald-400' : student.progress >= 50 ? 'bg-cyan-400' : 'bg-amber-400'
                              }`}
                              style={{ width: `${student.progress}%` }}
                            ></div>
                          </div>
                          <p className="text-xs text-slate-300 mt-1">{student.progress}%</p>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              student.status === 'Excellent'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : student.status === 'On Track'
                                  ? 'bg-cyan-500/20 text-cyan-400'
                                  : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {student.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-300">{student.attendance}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Assessments Tab */}
          {activeTab === 'assessments' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Assessments & Quizzes</h2>
                <button className="bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded-lg font-medium transition-colors">
                  Create Assessment
                </button>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <p className="text-slate-300">AI-powered assessment tools help you:</p>
                <ul className="mt-4 space-y-2 text-slate-300">
                  <li className="flex gap-2"><span className="text-cyan-400">•</span> Auto-generate quiz questions based on lesson content</li>
                  <li className="flex gap-2"><span className="text-cyan-400">•</span> Get instant grading and detailed analytics</li>
                  <li className="flex gap-2"><span className="text-cyan-400">•</span> Identify knowledge gaps in your students</li>
                  <li className="flex gap-2"><span className="text-cyan-400">•</span> Generate personalized remedial materials</li>
                  <li className="flex gap-2"><span className="text-cyan-400">•</span> Track learning outcomes and mastery levels</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
