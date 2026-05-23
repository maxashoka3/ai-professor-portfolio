import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { 
  LayoutDashboard, Upload, FileText, BookOpen, 
  Users, BarChart3, Settings, LogOut, Plus,
  TrendingUp, Download, Eye, Trash2, Edit
} from 'lucide-react'
import { notesData, blogPosts, projectsData } from '../lib/utils'
import toast from 'react-hot-toast'

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'notes', label: 'Manage Notes', icon: FileText },
  { id: 'blog', label: 'Blog Posts', icon: BookOpen },
  { id: 'projects', label: 'Projects', icon: Upload },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function Admin() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showUploadModal, setShowUploadModal] = useState(false)

  if (!isAdmin) {
    return (
      <main className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">You need admin privileges to access this page.</p>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold"
          >
            Go to Login
          </button>
        </div>
      </main>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardContent />
      case 'notes': return <NotesContent onUpload={() => setShowUploadModal(true)} />
      case 'blog': return <BlogContent />
      case 'projects': return <ProjectsContent />
      case 'analytics': return <AnalyticsContent />
      case 'students': return <StudentsContent />
      case 'settings': return <SettingsContent />
      default: return <DashboardContent />
    }
  }

  return (
    <main className="pt-20 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-64 flex-shrink-0"
          >
            <div className="lg:sticky lg:top-24 space-y-2">
              <div className="p-4 rounded-2xl glass mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center text-white font-bold">
                    {user?.name?.[0] || 'A'}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{user?.name}</p>
                    <p className="text-xs text-gray-500">Administrator</p>
                  </div>
                </div>
              </div>

              {sidebarItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === item.id
                        ? 'bg-primary-600 text-white'
                        : 'glass text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                )
              })}

              <button
                onClick={() => {
                  logout()
                  navigate('/')
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
             onClick={() => setShowUploadModal(false)}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl glass-strong p-6"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Upload New Note</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                <input type="text" className="w-full px-4 py-2 rounded-lg bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <select className="w-full px-4 py-2 rounded-lg bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10">
                  <option>Machine Learning</option>
                  <option>Deep Learning</option>
                  <option>NLP</option>
                  <option>Blockchain</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">File</label>
                <div className="border-2 border-dashed border-gray-300 dark:border-white/10 rounded-lg p-8 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Drag and drop or click to upload</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 py-2 rounded-lg glass text-gray-700 dark:text-gray-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    toast.success('Note uploaded successfully!')
                    setShowUploadModal(false)
                  }}
                  className="flex-1 py-2 rounded-lg bg-primary-600 text-white font-medium"
                >
                  Upload
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  )
}

function DashboardContent() {
  const stats = [
    { label: 'Total Notes', value: notesData.length, icon: FileText, color: 'text-blue-500' },
    { label: 'Blog Posts', value: blogPosts.length, icon: BookOpen, color: 'text-purple-500' },
    { label: 'Projects', value: projectsData.length, icon: Upload, color: 'text-cyan-500' },
    { label: 'Total Downloads', value: '15.2K', icon: Download, color: 'text-green-500' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Dashboard Overview</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="p-6 rounded-2xl glass">
              <Icon className={`w-8 h-8 ${stat.color} mb-3`} />
              <div className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl glass">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'New note uploaded', item: 'Deep Learning Basics', time: '2 hours ago' },
              { action: 'Blog post published', item: 'Understanding Transformers', time: '5 hours ago' },
              { action: 'Student enrolled', item: 'Machine Learning Masterclass', time: '1 day ago' },
              { action: 'Project updated', item: 'Pneumonia Detection', time: '2 days ago' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg glass">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.item}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl glass">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Upload Note', icon: Plus },
              { label: 'New Blog Post', icon: BookOpen },
              { label: 'Add Project', icon: Upload },
              { label: 'View Analytics', icon: TrendingUp },
            ].map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.label}
                  className="p-4 rounded-xl glass hover:bg-gray-100 dark:hover:bg-white/10 transition-colors flex flex-col items-center gap-2"
                >
                  <Icon className="w-6 h-6 text-primary-500" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{action.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function NotesContent({ onUpload }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Notes</h2>
        <button
          onClick={onUpload}
          className="px-4 py-2 rounded-xl bg-primary-600 text-white font-medium flex items-center gap-2 hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Upload Note
        </button>
      </div>
      <div className="space-y-3">
        {notesData.map((note) => (
          <div key={note.id} className="p-4 rounded-xl glass flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${note.color} flex items-center justify-center`}>
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">{note.topic}</h4>
                <p className="text-sm text-gray-500">{note.subject} | {note.downloads} downloads</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                <Eye className="w-4 h-4 text-gray-500" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                <Edit className="w-4 h-4 text-gray-500" />
              </button>
              <button className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function BlogContent() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Blog Posts</h2>
        <button className="px-4 py-2 rounded-xl bg-primary-600 text-white font-medium flex items-center gap-2 hover:bg-primary-700 transition-colors">
          <Plus className="w-4 h-4" />
          New Post
        </button>
      </div>
      <div className="space-y-3">
        {blogPosts.map((post) => (
          <div key={post.id} className="p-4 rounded-xl glass flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">{post.title}</h4>
              <p className="text-sm text-gray-500">{post.category} | {post.date}</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                <Edit className="w-4 h-4 text-gray-500" />
              </button>
              <button className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectsContent() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h2>
        <button className="px-4 py-2 rounded-xl bg-primary-600 text-white font-medium flex items-center gap-2 hover:bg-primary-700 transition-colors">
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {projectsData.map((project) => (
          <div key={project.id} className="p-4 rounded-xl glass">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">{project.title}</h4>
            <p className="text-sm text-gray-500 mb-3">{project.category}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="px-2 py-1 rounded-md bg-primary-50 dark:bg-primary-500/10 text-xs text-primary-700 dark:text-primary-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AnalyticsContent() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Analytics</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Page Views', value: '45.2K', change: '+12%', positive: true },
          { label: 'Unique Visitors', value: '12.8K', change: '+8%', positive: true },
          { label: 'Avg. Session', value: '4m 32s', change: '+15%', positive: true },
          { label: 'Bounce Rate', value: '32%', change: '-5%', positive: true },
          { label: 'Downloads', value: '15.2K', change: '+22%', positive: true },
          { label: 'New Students', value: '234', change: '+18%', positive: true },
        ].map((stat) => (
          <div key={stat.label} className="p-6 rounded-2xl glass">
            <div className="text-sm text-gray-500 mb-1">{stat.label}</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
            <div className={`text-sm ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function StudentsContent() {
  const students = [
    { name: 'Alice Johnson', email: 'alice@student.edu', course: 'Machine Learning', progress: 85 },
    { name: 'Bob Smith', email: 'bob@student.edu', course: 'Deep Learning', progress: 62 },
    { name: 'Carol White', email: 'carol@student.edu', course: 'NLP', progress: 91 },
    { name: 'David Brown', email: 'david@student.edu', course: 'Blockchain', progress: 45 },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Students</h2>
      <div className="space-y-3">
        {students.map((student, i) => (
          <div key={i} className="p-4 rounded-xl glass">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">{student.name}</h4>
                <p className="text-sm text-gray-500">{student.email}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-500/10 text-xs text-primary-700 dark:text-primary-300">
                {student.course}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-purple rounded-full"
                  style={{ width: `${student.progress}%` }}
                />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{student.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingsContent() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h2>
      <div className="space-y-6">
        <div className="p-6 rounded-2xl glass">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Profile Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Display Name</label>
              <input type="text" defaultValue="Dr. AI Professor" className="w-full px-4 py-2 rounded-lg bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
              <input type="email" defaultValue="professor@university.edu" className="w-full px-4 py-2 rounded-lg bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
              <textarea rows={3} defaultValue="Data Scientist & Assistant Professor" className="w-full px-4 py-2 rounded-lg bg-white dark:bg-dark-surface border border-gray-200 dark:border-white/10 resize-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
