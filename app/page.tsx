'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Play, Zap, Target, Crown, ArrowRight, Scroll, Timer, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import ScriptGenerator from '@/components/ScriptGenerator'
import PricingSection from '@/components/PricingSection'
import FeatureShowcase from '@/components/FeatureShowcase'
import AuthButton from '@/components/AuthButton'

export default function Home() {
  const [showGenerator, setShowGenerator] = useState(false)

  const handleGetStarted = () => {
    setShowGenerator(true)
    // Smooth scroll to generator section
    setTimeout(() => {
      document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="relative z-10 p-6">
        <nav className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <FileText className="h-8 w-8 text-blue-400" />
            <h1 className="text-2xl font-bold text-white">ScriptGenius</h1>
          </div>
          <div className="hidden md:flex space-x-6 items-center">
            <a href="#features" className="text-white hover:text-pink-300 transition-colors">Features</a>
            <a href="#pricing" className="text-white hover:text-pink-300 transition-colors">Pricing</a>
            <AuthButton />
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Generate <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Professional</span> Video Scripts
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              AI-powered script generator with proven templates for creators. Generate engaging scripts with teleprompter view and shot lists.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 animate-glow flex items-center space-x-2"
            >
              <span>Generate Scripts Free</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <div className="flex items-center space-x-4 text-gray-300">
              <div className="flex items-center space-x-1">
                <Crown className="h-5 w-5 text-yellow-400" />
                <span>No Credit Card</span>
              </div>
              <div className="flex items-center space-x-1">
                <Timer className="h-5 w-5 text-green-400" />
                <span>Ready in Seconds</span>
              </div>
            </div>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center items-center gap-8 text-gray-400 mb-20"
          >
            <div className="flex items-center space-x-2">
              <Scroll className="h-5 w-5" />
              <span>100K+ Scripts Generated</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>15K+ Active Creators</span>
            </div>
            <div className="flex items-center space-x-2">
              <Play className="h-5 w-5" />
              <span>Proven Templates</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <FeatureShowcase />

      {/* Idea Generator Section */}
      {showGenerator && (
        <section id="generator" className="relative z-10 px-6 py-20">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
                Generate Your Professional Script
              </h2>
              <ScriptGenerator />
            </motion.div>
          </div>
        </section>
      )}

      {/* Pricing Section */}
      <PricingSection />

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <FileText className="h-6 w-6 text-blue-400" />
            <span className="text-xl font-bold text-white">ScriptGenius</span>
          </div>
          <p>&copy; 2025 ScriptGenius. All rights reserved.</p>
        </div>
      </footer>

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
      </div>
    </div>
  )
}