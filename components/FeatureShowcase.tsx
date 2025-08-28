'use client'

import { motion } from 'framer-motion'
import { FileText, Play, Timer, Scroll, Download, Users } from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: "Proven Script Templates",
    description: "15+ battle-tested script formats that have generated millions of views across all platforms."
  },
  {
    icon: Timer,
    title: "Perfect Timing & Pacing",
    description: "Scripts optimized for each platform's ideal video length with precise timing for maximum retention."
  },
  {
    icon: Scroll,
    title: "Professional Teleprompter",
    description: "Built-in teleprompter view with customizable text size and scroll speed for smooth delivery."
  },
  {
    icon: Play,
    title: "Shot List Generator",
    description: "Automatic shot lists and production notes to help you film like a professional."
  },
  {
    icon: Download,
    title: "Multiple Export Formats",
    description: "Export scripts as PDF, Word, or plain text. Perfect for sharing with your team or clients."
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share scripts with your team, get feedback, and iterate together for better content."
  }
]

export default function FeatureShowcase() {
  return (
    <section id="features" className="relative z-10 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Creators Choose ScriptGenius
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Stop winging it with your scripts. Generate professional, engaging scripts that keep viewers watching.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 group"
            >
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 glass rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">100K+</div>
              <div className="text-gray-300">Scripts Generated</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">15K+</div>
              <div className="text-gray-300">Active Creators</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">97%</div>
              <div className="text-gray-300">Creator Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">40%</div>
              <div className="text-gray-300">Higher Retention</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}