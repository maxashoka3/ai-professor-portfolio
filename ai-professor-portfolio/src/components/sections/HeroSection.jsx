import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Download, BookOpen, Mail, ArrowRight, 
  Brain, Code2, Database, Globe, Microscope, 
  GraduationCap, Cpu 
} from 'lucide-react'

const typingWords = [
  'Machine Learning',
  'Deep Learning',
  'Natural Language Processing',
  'Blockchain',
  'Research',
  'Teaching',
  'Computer Vision',
  'Data Mining'
]

export default function HeroSection() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const word = typingWords[currentWordIndex]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentText.length < word.length) {
          setCurrentText(word.slice(0, currentText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(word.slice(0, currentText.length - 1))
        } else {
          setIsDeleting(false)
          setCurrentWordIndex((prev) => (prev + 1) % typingWords.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentWordIndex])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Available for Research Collaboration</span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
            >
              <span className="text-gray-900 dark:text-white">Data Scientist</span>
              <br />
              <span className="gradient-text">Assistant Professor</span>
              <br />
              <span className="text-gray-900 dark:text-white text-3xl sm:text-4xl lg:text-5xl">AI Research Enthusiast</span>
            </motion.h1>

            <motion.div variants={itemVariants} className="h-12 mb-8">
              <span className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 font-mono">
                I specialize in{' '}
                <span className="text-primary-600 dark:text-primary-400 font-semibold">
                  {currentText}
                </span>
                <span className="animate-pulse text-primary-500">|</span>
              </span>
            </motion.div>

            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Bridging the gap between cutting-edge AI research and practical education. 
              Passionate about mentoring students and building intelligent systems that solve real-world problems.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#research"
                className="group px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-all hover:shadow-lg hover:shadow-primary-500/25 flex items-center gap-2"
              >
                <Microscope className="w-5 h-5" />
                View Research
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#"
                className="px-6 py-3 rounded-xl glass text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>
              <a
                href="/notes"
                className="px-6 py-3 rounded-xl glass text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <BookOpen className="w-5 h-5" />
                Explore Notes
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl glass text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div 
              variants={itemVariants}
              className="mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0"
            >
              {[
                { value: '24+', label: 'Publications' },
                { value: '500+', label: 'Students' },
                { value: '15+', label: 'Projects' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative Rings */}
              <div className="absolute inset-0 -m-4 rounded-full border-2 border-dashed border-primary-500/30 animate-spin-slow" />
              <div className="absolute inset-0 -m-8 rounded-full border-2 border-dashed border-accent-purple/20 animate-spin-slow" style={{ animationDirection: 'reverse' }} />

              {/* Main Image Container */}
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden gradient-border p-1">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-100 to-accent-purple/20 dark:from-primary-900/30 dark:to-accent-purple/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center">
                      <GraduationCap className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-lg font-semibold text-gray-800 dark:text-white">Dr. AI Professor</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Ph.D. in Computer Science</p>
                  </div>
                </div>
              </div>

              {/* Floating Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 glass px-4 py-2 rounded-xl shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-primary-500" />
                  <span className="text-sm font-medium">AI Expert</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-xl shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-accent-purple" />
                  <span className="text-sm font-medium">Developer</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/2 -right-8 glass px-4 py-2 rounded-xl shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-accent-cyan" />
                  <span className="text-sm font-medium">Data Scientist</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
