'use client'

import { signIn, getProviders } from 'next-auth/react'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, Mail, Github, Loader2 } from 'lucide-react'

export default function SignIn() {
  const [providers, setProviders] = useState<any>(null)
  const [loading, setLoading] = useState('')

  useEffect(() => {
    const setAuthProviders = async () => {
      const res = await getProviders()
      setProviders(res)
    }
    setAuthProviders()
  }, [])

  const handleSignIn = async (providerId: string) => {
    setLoading(providerId)
    await signIn(providerId, { callbackUrl: '/' })
    setLoading('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
      >
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <FileText className="h-8 w-8 text-blue-400" />
            <h1 className="text-2xl font-bold text-white">ScriptGenius</h1>
          </div>
          <p className="text-gray-300">
            Sign in to generate professional video scripts
          </p>
        </div>

        <div className="space-y-4">
          {providers && Object.values(providers).map((provider: any) => (
            <motion.button
              key={provider.name}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSignIn(provider.id)}
              disabled={loading === provider.id}
              className="w-full flex items-center justify-center space-x-3 bg-white/10 hover:bg-white/20 transition-colors rounded-lg px-4 py-3 text-white border border-white/20"
            >
              {loading === provider.id ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : provider.name === 'Google' ? (
                <Mail className="h-5 w-5" />
              ) : (
                <Github className="h-5 w-5" />
              )}
              <span>
                {loading === provider.id ? 'Signing in...' : `Continue with ${provider.name}`}
              </span>
            </motion.button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>

        <div className="mt-6 text-center">
          <div className="text-sm text-gray-300">
            <div className="flex items-center justify-center space-x-4 mb-2">
              <span className="text-green-400">✓ 3 Free Scripts</span>
              <span className="text-blue-400">✓ Professional Templates</span>
            </div>
            <p className="text-xs text-gray-400">
              Upgrade to Pro for unlimited script generation
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}