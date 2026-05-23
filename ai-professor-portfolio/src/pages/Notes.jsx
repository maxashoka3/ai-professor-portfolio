import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { notesData } from '../lib/utils'
import { 
  Search, Download, Eye, BookOpen, Filter, 
  FileText, Presentation, X, Star, TrendingUp, Clock 
} from 'lucide-react'

export default function Notes() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSubject, setSelectedSubject] = useState(searchParams.get('subject') || 'All')
  const [selectedSemester, setSelectedSemester] = useState('All')
  const [selectedType, setSelectedType] = useState('All')
  const [previewNote, setPreviewNote] = useState(null)
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem('favorites')
    return stored ? JSON.parse(stored) : []
  })

  const subjects = ['All', ...new Set(notesData.map(n => n.subject))]
  const semesters = ['All', ...new Set(notesData.map(n => n.semester))]
  const types = ['All', ...new Set(notesData.map(n => n.type))]

  const filteredNotes = useMemo(() => {
    return notesData.filter(note => {
      const matchesSearch = note.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.subject.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesSubject = selectedSubject === 'All' || note.subject === selectedSubject
      const matchesSemester = selectedSemester === 'All' || note.semester === selectedSemester
      const matchesType = selectedType === 'All' || note.type === selectedType
      return matchesSearch && matchesSubject && matchesSemester && matchesType
    })
  }, [searchQuery, selectedSubject, selectedSemester, selectedType])

  const toggleFavorite = (id) => {
    const newFavorites = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id]
    setFavorites(newFavorites)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  }

  const recentNotes = [...notesData].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3)
  const popularNotes = [...notesData].sort((a, b) => b.downloads - a.downloads).slice(0, 3)

  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Study <span className="gradient-text">Materials</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Premium notes, presentations, and resources for AI and Data Science courses.
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search notes, topics, subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl glass text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-4 py-3 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="px-4 py-3 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {semesters.map(s => <option key={s} value={s}>{s === 'All' ? 'All Semesters' : s + ' Semester'}</option>)}
              </select>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-3 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {types.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="p-4 rounded-xl glass flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-primary-500" />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{notesData.length}</div>
              <div className="text-sm text-gray-500">Total Resources</div>
            </div>
          </div>
          <div className="p-4 rounded-xl glass flex items-center gap-3">
            <Download className="w-8 h-8 text-accent-purple" />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {notesData.reduce((acc, n) => acc + n.downloads, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Total Downloads</div>
            </div>
          </div>
          <div className="p-4 rounded-xl glass flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-accent-cyan" />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{subjects.length - 1}</div>
              <div className="text-sm text-gray-500">Subjects</div>
            </div>
          </div>
          <div className="p-4 rounded-xl glass flex items-center gap-3">
            <Star className="w-8 h-8 text-yellow-500" />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{favorites.length}</div>
              <div className="text-sm text-gray-500">Favorites</div>
            </div>
          </div>
        </div>

        {/* Recently Added & Popular */}
        {!searchQuery && selectedSubject === 'All' && selectedSemester === 'All' && selectedType === 'All' && (
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-500" />
                Recently Added
              </h3>
              <div className="space-y-3">
                {recentNotes.map((note) => (
                  <div key={note.id} className="p-4 rounded-xl glass flex items-center gap-4 hover-lift cursor-pointer"
                       onClick={() => setPreviewNote(note)}>
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${note.color} flex items-center justify-center`}>
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 dark:text-white truncate">{note.topic}</h4>
                      <p className="text-sm text-gray-500">{note.subject}</p>
                    </div>
                    <span className="text-xs text-gray-400">{note.date}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent-purple" />
                Most Downloaded
              </h3>
              <div className="space-y-3">
                {popularNotes.map((note) => (
                  <div key={note.id} className="p-4 rounded-xl glass flex items-center gap-4 hover-lift cursor-pointer"
                       onClick={() => setPreviewNote(note)}>
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${note.color} flex items-center justify-center`}>
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 dark:text-white truncate">{note.topic}</h4>
                      <p className="text-sm text-gray-500">{note.subject}</p>
                    </div>
                    <span className="text-xs text-gray-400">{note.downloads} downloads</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Notes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredNotes.map((note, index) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group rounded-2xl glass overflow-hidden hover-lift"
            >
              <div className={`h-32 bg-gradient-to-br ${note.color} flex items-center justify-center`}>
                <BookOpen className="w-12 h-12 text-white/80" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-primary-600 dark:text-primary-400">{note.subject}</span>
                  <button
                    onClick={() => toggleFavorite(note.id)}
                    className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                  >
                    <Star className={`w-4 h-4 ${favorites.includes(note.id) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`} />
                  </button>
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">{note.topic}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{note.description}</p>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>{note.type}</span>
                  <span>{note.size}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setPreviewNote(note)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg glass text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>
                  <button
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No notes found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Preview Modal */}
        {previewNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
               onClick={() => setPreviewNote(null)}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl glass-strong p-6"
            >
              <button
                onClick={() => setPreviewNote(null)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`h-40 rounded-xl bg-gradient-to-br ${previewNote.color} flex items-center justify-center mb-6`}>
                <BookOpen className="w-16 h-16 text-white/80" />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{previewNote.topic}</h2>
              <p className="text-primary-600 dark:text-primary-400 font-medium mb-4">{previewNote.subject}</p>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{previewNote.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 rounded-lg glass">
                  <span className="text-xs text-gray-500">File Type</span>
                  <p className="font-medium text-gray-900 dark:text-white">{previewNote.type}</p>
                </div>
                <div className="p-3 rounded-lg glass">
                  <span className="text-xs text-gray-500">Size</span>
                  <p className="font-medium text-gray-900 dark:text-white">{previewNote.size}</p>
                </div>
                <div className="p-3 rounded-lg glass">
                  <span className="text-xs text-gray-500">Semester</span>
                  <p className="font-medium text-gray-900 dark:text-white">{previewNote.semester}</p>
                </div>
                <div className="p-3 rounded-lg glass">
                  <span className="text-xs text-gray-500">Downloads</span>
                  <p className="font-medium text-gray-900 dark:text-white">{previewNote.downloads}</p>
                </div>
              </div>

              <button className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-colors flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download {previewNote.type}
              </button>
            </motion.div>
          </div>
        )}
      </div>
    </main>
  )
}
