'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Copy, Heart, Share2, Play, Timer, Eye, Loader2, Scroll, Download, MessageCircle, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import { SCRIPT_TEMPLATES, SCRIPT_CATEGORIES, PLATFORMS, NICHES, ScriptTemplate, GeneratedScript } from '@/lib/scriptTemplates'

interface GeneratedScriptSection {
  title: string
  content: string
  duration: number
  notes: string[]
}

interface Script {
  id: string
  templateName: string
  niche: string
  topic: string
  platform: string
  sections: GeneratedScriptSection[]
  totalDuration: number
  wordCount: number
  hooks: number
}

export default function ScriptGenerator() {
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedTemplate, setSelectedTemplate] = useState<ScriptTemplate | null>(null)
  const [selectedPlatform, setSelectedPlatform] = useState('TikTok')
  const [selectedNiche, setSelectedNiche] = useState('Lifestyle')
  const [customTopic, setCustomTopic] = useState('')
  const [scripts, setScripts] = useState<Script[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [freeUsesLeft, setFreeUsesLeft] = useState(3)
  const [showTeleprompter, setShowTeleprompter] = useState<string | null>(null)

  const filteredTemplates = selectedCategory === 'All Categories' 
    ? SCRIPT_TEMPLATES 
    : SCRIPT_TEMPLATES.filter(template => template.category === selectedCategory)

  const generateScript = async () => {
    if (!selectedTemplate) {
      toast.error('Please select a script template first!')
      return
    }

    if (!customTopic.trim()) {
      toast.error('Please enter a topic for your script!')
      return
    }

    if (freeUsesLeft <= 0) {
      toast.error('Free uses exhausted! Upgrade to Pro for unlimited scripts.')
      return
    }

    setIsLoading(true)
    
    // Simulate AI generation with realistic delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Generate script based on template and user inputs
    const generatedSections = selectedTemplate.structure.map(section => {
      let content = generateSectionContent(section, customTopic, selectedNiche, selectedPlatform)
      
      return {
        title: section.title,
        content: content,
        duration: section.duration,
        notes: section.tips
      }
    })

    const totalDuration = generatedSections.reduce((sum, section) => sum + section.duration, 0)
    const wordCount = generatedSections.reduce((sum, section) => sum + section.content.split(' ').length, 0)

    const newScript: Script = {
      id: Date.now().toString(),
      templateName: selectedTemplate.name,
      niche: selectedNiche,
      topic: customTopic,
      platform: selectedPlatform,
      sections: generatedSections,
      totalDuration,
      wordCount,
      hooks: selectedTemplate.hooks
    }
    
    setScripts([newScript, ...scripts])
    setFreeUsesLeft(prev => prev - 1)
    setIsLoading(false)
    
    toast.success('Professional script generated!')
  }

  const generateSectionContent = (section: any, topic: string, niche: string, platform: string): string => {
    // This would call the API in production, but for demo we'll generate based on templates
    switch (section.title.toLowerCase()) {
      case 'hook':
        return `Did you know that ${topic} can completely transform your ${niche.toLowerCase()}? What I discovered will shock you...`
      case 'problem/before':
        return `Like many people, I used to struggle with ${topic}. It felt impossible to make real progress, and I was constantly frustrated by...`
      case 'the journey':
        return `So I decided to take action. Over the next few weeks, I committed to changing my approach to ${topic}. Here's exactly what I did...`
      case 'the result':
        return `The transformation was incredible! After implementing these changes, I saw dramatic improvements in my ${niche.toLowerCase()}...`
      case 'call to action':
        return `What aspect of ${topic} do you want to improve? Drop a comment below and I'll help you get started!`
      case 'preview/overview':
        return `By the end of this ${platform.toLowerCase()} video, you'll know exactly how to master ${topic} in your ${niche.toLowerCase()} journey.`
      case 'step 1':
        return `First, you need to understand the foundation of ${topic}. The key principle that most people miss is...`
      case 'step 2':
        return `Next, implement this specific strategy that I've tested extensively with ${topic}. This is what separates beginners from experts...`
      case 'step 3':
        return `Finally, optimize your approach by focusing on this advanced technique for ${topic}. This is where you'll see breakthrough results...`
      case 'wrap-up':
        return `Remember, mastering ${topic} takes practice, but with these steps, you're well on your way to success in ${niche.toLowerCase()}!`
      default:
        return `This section covers important aspects of ${topic} that will help you succeed in ${niche.toLowerCase()}. Here are the key points you need to know...`
    }
  }

  const copyScript = (script: Script) => {
    const fullScript = script.sections.map(section => 
      `${section.title.toUpperCase()}\n${section.content}`
    ).join('\n\n')
    
    navigator.clipboard.writeText(fullScript)
    toast.success('Script copied to clipboard!')
  }

  const downloadScript = (script: Script) => {
    const content = `# ${script.templateName} Script
## Topic: ${script.topic}
## Niche: ${script.niche}  
## Platform: ${script.platform}
## Duration: ${script.totalDuration}s
## Word Count: ${script.wordCount}

${script.sections.map(section => 
  `### ${section.title} (${section.duration}s)
${section.content}

**Production Notes:**
${section.notes.map(note => `- ${note}`).join('\n')}
`).join('\n')}

Generated by ScriptGenius - Professional Scripts for Creators`

    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${script.topic.replace(/\s+/g, '-')}-script.md`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Script downloaded!')
  }

  return (
    <div className="glass rounded-2xl p-8 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-blue-500/20 px-4 py-2 rounded-full mb-4">
          <FileText className="h-5 w-5 text-blue-400" />
          <span className="text-blue-300 font-medium">
            {freeUsesLeft} Free Scripts Left
          </span>
        </div>
      </div>

      {/* Template Selection */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-white mb-4">Choose a Script Template</h3>
        
        {/* Category Filter */}
        <div className="mb-6">
          <label className="block text-white font-medium mb-3">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-auto bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {SCRIPT_CATEGORIES.map(category => (
              <option key={category} value={category} className="bg-gray-800">
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Template Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {filteredTemplates.map(template => (
            <motion.div
              key={template.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedTemplate(template)}
              className={`cursor-pointer p-4 rounded-lg border transition-all ${
                selectedTemplate?.id === template.id
                  ? 'bg-blue-500/20 border-blue-400'
                  : 'bg-white/5 border-white/10 hover:border-blue-400/50'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-white">{template.name}</h4>
                <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300">
                  {template.difficulty}
                </span>
              </div>
              <p className="text-sm text-gray-300 mb-3">{template.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-3">
                {template.platforms.slice(0, 2).map(platform => (
                  <span key={platform} className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                    {platform}
                  </span>
                ))}
              </div>
              
              <div className="flex justify-between text-xs text-gray-400">
                <span>{template.duration}</span>
                <span>{template.avgViews} avg views</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Configuration */}
      {selectedTemplate && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h3 className="text-xl font-bold text-white mb-4">Configure Your Script</h3>
          
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-white font-medium mb-3">Platform</label>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {selectedTemplate.platforms.map(platform => (
                  <option key={platform} value={platform} className="bg-gray-800">
                    {platform}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-white font-medium mb-3">Niche</label>
              <select
                value={selectedNiche}
                onChange={(e) => setSelectedNiche(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {NICHES.map(niche => (
                  <option key={niche} value={niche} className="bg-gray-800">
                    {niche}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-white font-medium mb-3">Topic</label>
              <input
                type="text"
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                placeholder="e.g., morning routine, productivity tips..."
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={generateScript}
              disabled={isLoading || freeUsesLeft <= 0}
              className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 mx-auto"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Generating Script...</span>
                </>
              ) : (
                <>
                  <Zap className="h-5 w-5" />
                  <span>Generate Professional Script</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      )}

      {/* Generated Scripts */}
      <AnimatePresence>
        {scripts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white text-center mb-6">
              Your Generated Scripts
            </h3>
            
            {scripts.map((script, index) => (
              <motion.div
                key={script.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-blue-400/30 transition-colors"
              >
                {/* Script Header */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 mb-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-xl font-bold text-white">{script.topic}</h4>
                      <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
                        {script.templateName}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-gray-300 text-sm">
                      <span className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{script.platform}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Timer className="h-4 w-4" />
                        <span>{script.totalDuration}s</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FileText className="h-4 w-4" />
                        <span>{script.wordCount} words</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Script Sections */}
                <div className="space-y-4 mb-6">
                  {script.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="bg-white/5 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-semibold text-white">{section.title}</h5>
                        <span className="text-xs text-gray-400">{section.duration}s</span>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed mb-3">{section.content}</p>
                      
                      {section.notes.length > 0 && (
                        <div className="border-t border-white/10 pt-2">
                          <p className="text-xs text-gray-400 mb-1">Production Notes:</p>
                          <ul className="text-xs text-gray-400 space-y-1">
                            {section.notes.slice(0, 2).map((note, noteIndex) => (
                              <li key={noteIndex} className="flex items-start">
                                <span className="text-blue-400 mr-1">•</span>
                                {note}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Script Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => copyScript(script)}
                      className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <Copy className="h-4 w-4" />
                      <span>Copy</span>
                    </button>
                    <button
                      onClick={() => downloadScript(script)}
                      className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </button>
                    <button
                      onClick={() => setShowTeleprompter(showTeleprompter === script.id ? null : script.id)}
                      className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      <Scroll className="h-4 w-4" />
                      <span>Teleprompter</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-pink-400 transition-colors">
                      <Heart className="h-4 w-4" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>

                {/* Teleprompter View */}
                {showTeleprompter === script.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 p-6 bg-black/50 rounded-lg border border-blue-400/30"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="font-semibold text-blue-300">Teleprompter View</h5>
                      <div className="flex items-center space-x-2 text-sm text-gray-300">
                        <Play className="h-4 w-4" />
                        <span>Ready for recording</span>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      {script.sections.map((section, idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-blue-300 font-medium text-sm mb-2 uppercase tracking-wide">
                            {section.title} • {section.duration}s
                          </div>
                          <div className="text-white text-lg leading-relaxed font-medium">
                            {section.content}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {freeUsesLeft === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mt-8 p-6 bg-gradient-to-r from-blue-500/20 to-cyan-600/20 rounded-xl border border-blue-500/30"
        >
          <h4 className="text-xl font-bold text-white mb-2">Free Limit Reached!</h4>
          <p className="text-gray-300 mb-4">Upgrade to Pro for unlimited script generation</p>
          <button className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-3 rounded-lg text-white font-medium hover:from-blue-600 hover:to-cyan-700 transition-colors">
            Upgrade to Pro - $19/month
          </button>
        </motion.div>
      )}
    </div>
  )
}