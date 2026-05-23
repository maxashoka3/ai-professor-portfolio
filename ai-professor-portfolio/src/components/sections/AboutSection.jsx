import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Brain, Network, GitBranch, Database, 
  Eye, MessageSquare, Cpu, Layers, 
  BookOpen, Users, Lightbulb, Award 
} from 'lucide-react'

const expertise = [
  { name: 'Machine Learning', icon: Brain, description: 'Supervised & unsupervised learning, ensemble methods, model optimization' },
  { name: 'Soft Computing', icon: Cpu, description: 'Fuzzy logic, neural networks, genetic algorithms, hybrid systems' },
  { name: 'Neural Networks', icon: Network, description: 'CNN, RNN, LSTM, Transformers, attention mechanisms' },
  { name: 'Fuzzy Logic', icon: Layers, description: 'Fuzzy inference systems, membership functions, defuzzification' },
  { name: 'Genetic Algorithms', icon: GitBranch, description: 'Evolutionary computation, optimization, selection strategies' },
  { name: 'Blockchain', icon: Database, description: 'Smart contracts, DApps, consensus mechanisms, Web3' },
  { name: 'Data Mining', icon: Database, description: 'Association rules, clustering, classification, pattern recognition' },
  { name: 'NLP', icon: MessageSquare, description: 'Text processing, sentiment analysis, transformers, LLMs' },
  { name: 'Computer Vision', icon: Eye, description: 'Image classification, object detection, segmentation' },
  { name: 'Deep Learning', icon: Brain, description: 'Advanced architectures, transfer learning, generative models' },
]

const highlights = [
  { icon: BookOpen, title: 'Academic Background', desc: 'Ph.D. in Computer Science with specialization in Artificial Intelligence and Machine Learning from top-tier university.' },
  { icon: Users, title: 'Teaching Experience', desc: '6+ years of teaching experience at undergraduate and postgraduate levels with innovative pedagogical approaches.' },
  { icon: Lightbulb, title: 'Research Focus', desc: 'Active researcher in deep learning, medical AI, and blockchain applications with 24+ published papers.' },
  { icon: Award, title: 'Mentoring', desc: 'Mentored 500+ students in AI/ML projects, guiding them to successful careers in data science.' },
]

export default function AboutSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="relative py-24 overflow-hidden">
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
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Passionate About <span className="gradient-text">AI & Education</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Combining rigorous academic research with practical industry experience to advance the field of artificial intelligence.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl glass hover-lift card-glow"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Expertise Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Areas of <span className="gradient-text">Expertise</span>
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {expertise.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group p-5 rounded-xl glass hover:shadow-xl transition-all duration-300 cursor-default"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-purple/20 flex items-center justify-center group-hover:from-primary-500 group-hover:to-accent-purple transition-all">
                    <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{item.name}</h4>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-500 leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary-500/10 via-accent-purple/10 to-accent-cyan/10 border border-primary-500/20"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Professional Philosophy</h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 italic leading-relaxed">
              "I believe in the transformative power of AI to solve complex real-world problems. 
              My mission is to bridge the gap between cutting-edge research and practical applications, 
              while nurturing the next generation of AI practitioners through rigorous education and mentorship."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
