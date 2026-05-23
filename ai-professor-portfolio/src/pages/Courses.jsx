import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { coursesData } from '../lib/utils'
import { 
  Clock, Users, BarChart3, BookOpen, CheckCircle, 
  Play, Award, ChevronDown, ChevronUp, GraduationCap 
} from 'lucide-react'

export default function Courses() {
  const [expandedCourse, setExpandedCourse] = useState(null)
  const [enrolledCourses, setEnrolledCourses] = useState(() => {
    const stored = localStorage.getItem('enrolledCourses')
    return stored ? JSON.parse(stored) : []
  })

  const toggleExpand = (id) => {
    setExpandedCourse(expandedCourse === id ? null : id)
  }

  const enroll = (id) => {
    const newEnrolled = [...enrolledCourses, id]
    setEnrolledCourses(newEnrolled)
    localStorage.setItem('enrolledCourses', JSON.stringify(newEnrolled))
  }

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-500/10'
      case 'Intermediate': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-500/10'
      case 'Advanced': return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10'
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-500/10'
    }
  }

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
            Online <span className="gradient-text">Courses</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Structured learning paths designed to take you from fundamentals to advanced concepts.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          <div className="p-6 rounded-2xl glass text-center">
            <GraduationCap className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{coursesData.length}</div>
            <div className="text-sm text-gray-500">Courses</div>
          </div>
          <div className="p-6 rounded-2xl glass text-center">
            <Users className="w-8 h-8 text-accent-purple mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {coursesData.reduce((acc, c) => acc + c.students, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">Students Enrolled</div>
          </div>
          <div className="p-6 rounded-2xl glass text-center">
            <Award className="w-8 h-8 text-accent-cyan mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white">100%</div>
            <div className="text-sm text-gray-500">Completion Rate</div>
          </div>
        </div>

        {/* Courses */}
        <div className="space-y-6">
          {coursesData.map((course, index) => {
            const isExpanded = expandedCourse === course.id
            const isEnrolled = enrolledCourses.includes(course.id)

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl glass overflow-hidden"
              >
                <div 
                  className="p-6 cursor-pointer"
                  onClick={() => toggleExpand(course.id)}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Course Image */}
                    <div className="w-full lg:w-48 h-32 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-12 h-12 text-white/80" />
                    </div>

                    {/* Course Info */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                          {course.level}
                        </span>
                        {isEnrolled && (
                          <span className="px-3 py-1 rounded-full text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-500/10">
                            Enrolled
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{course.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">{course.description}</p>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Play className="w-4 h-4" />
                          {course.lectures} Lectures
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Users className="w-4 h-4" />
                          {course.students} Students
                        </span>
                        <span className="flex items-center gap-1.5">
                          <BarChart3 className="w-4 h-4" />
                          {course.assignments} Assignments
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      {!isEnrolled ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            enroll(course.id)
                          }}
                          className="px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-colors whitespace-nowrap"
                        >
                          Enroll Now
                        </button>
                      ) : (
                        <button
                          className="px-6 py-3 rounded-xl glass text-primary-600 dark:text-primary-400 font-semibold whitespace-nowrap"
                        >
                          Continue
                        </button>
                      )}
                      <button className="p-3 rounded-xl glass hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-gray-200 dark:border-white/10"
                  >
                    <div className="p-6">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Course Syllabus</h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {course.syllabus.map((topic, i) => (
                          <div key={i} className="flex items-center gap-3 p-3 rounded-lg glass">
                            <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
