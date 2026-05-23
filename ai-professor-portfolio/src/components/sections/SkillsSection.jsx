import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skillsData } from '../../lib/utils'
import { 
  Brain, Flame, BarChart3, MessageSquare, Network,
  Database, PieChart, BarChart, TrendingUp, Link,
  FileText, Globe, Cloud, Code2
} from 'lucide-react'

const iconMap = {
  Brain, Flame, BarChart3, MessageSquare, Network,
  Database, PieChart, BarChart, TrendingUp, Link,
  FileText, Globe, Cloud, Code2
}

export default function SkillsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const categories = [...new Set(skillsData.map(s => s.category))]

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-500/10 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            Skills & Technologies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical <span className="gradient-text">Proficiency</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive toolkit spanning machine learning, data engineering, and software development.
          </p>
        </motion.div>

        {/* Skills by Category */}
        {categories.map((category, catIndex) => (
          <div key={category} className="mb-12">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2"
            >
              <div className="w-8 h-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple" />
              {category}
            </motion.h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skillsData
                .filter(skill => skill.category === category)
                .map((skill, index) => {
                  const Icon = iconMap[skill.icon] || Code2
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                      className="group p-5 rounded-xl glass hover-lift card-glow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-purple/20 flex items-center justify-center group-hover:from-primary-500 group-hover:to-accent-purple transition-all">
                            <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors" />
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                        </div>
                        <span className="text-sm font-bold text-primary-600 dark:text-primary-400">{skill.level}%</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="relative h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: 0.5 + index * 0.05, ease: 'easeOut' }}
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple"
                        />
                      </div>
                    </motion.div>
                  )
                })}
            </div>
          </div>
        ))}

        {/* Skill Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 p-8 rounded-2xl glass"
        >
          <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-6">Technology Stack</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Keras', 'OpenCV', 
              'NLTK', 'SpaCy', 'Hugging Face', 'LangChain', 'FastAPI', 'Flask', 'Docker', 'Kubernetes',
              'AWS', 'GCP', 'MongoDB', 'PostgreSQL', 'Redis', 'Git', 'Jupyter', 'Tableau', 'Power BI',
              'Solidity', 'Web3.js', 'React', 'Next.js', 'Tailwind CSS'].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.02 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 rounded-lg bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-300 text-sm font-medium hover:bg-primary-100 dark:hover:bg-primary-500/20 transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
