import { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import GitHubProvider from 'next-auth/providers/github'

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID || '',
      clientSecret: process.env.GITHUB_SECRET || '',
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub
      }
      return session
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
}

// Mock user data for development
export interface User {
  id: string
  email: string
  name: string
  scriptsUsed: number
  subscription: 'free' | 'pro' | 'agency'
  subscriptionExpires?: Date
}

// Mock database functions for development
export const getUserUsage = async (userId: string): Promise<User> => {
  // In production, this would query your database
  return {
    id: userId,
    email: 'user@example.com',
    name: 'Demo User',
    scriptsUsed: 1,
    subscription: 'free',
  }
}

export const incrementUsage = async (userId: string): Promise<void> => {
  // In production, this would update the database
  console.log(`Incremented usage for user: ${userId}`)
}

export const canGenerateScript = async (userId: string): Promise<boolean> => {
  const user = await getUserUsage(userId)
  
  if (user.subscription === 'pro' || user.subscription === 'agency') {
    return true
  }
  
  // Free users get 3 scripts
  return user.scriptsUsed < 3
}