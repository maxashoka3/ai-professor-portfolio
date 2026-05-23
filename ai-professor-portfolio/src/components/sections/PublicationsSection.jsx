import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { publicationsData } from '../../lib/utils'
import { FileText, ExternalLink, Download, BookOpen } from 'lucide-react'

export default function PublicationsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="publications" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-500/10 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            Publications
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Research <span className="gradient-text">Publications</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Peer-reviewed publications in top-tier journals and conferences.
          </p>
        </motion.div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: 'Publications', value: '24+' },
            { label: 'Citations', value: '850+' },
            { label: 'h-index', value: '12' },
            { label: 'i10-index', value: '18' },
          ].map((metric) => (
            <div key={metric.label} className="p-4 rounded-xl glass text-center">
              <div className="text-2xl font-bold gradient-text">{metric.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-500">{metric.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Publications List */}
        <div className="space-y-4">
          {publicationsData.map((pub, index) => (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              className="group p-6 rounded-2xl glass hover-lift"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {pub.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {pub.journal}
                    </span>
                    <span>|</span>
                    <span>{pub.year}</span>
                    <span>|</span>
                    <span>{pub.citations} citations</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {pub.abstract}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                      DOI
                    </a>
                    <a
                      href={pub.pdf}
                      className="flex items-center gap-1.5 text-sm text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      <Download className="w-4 h-4" />
                      PDF
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <a
            href="https://scholar.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl glass hover:bg-gray-100 dark:hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5 text-primary-600" />
            Google Scholar
          </a>
          <a
            href="https://orcid.org"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl glass hover:bg-gray-100 dark:hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            <ExternalLink className="w-5 h-5 text-accent-green" />
            ORCID Profile
          </a>
        </motion.div>
      </div>
    </section>
  )
}
