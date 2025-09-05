import { compare } from 'bcryptjs'

import NextAuth from 'next-auth'
import type { AuthOptions } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'

import { supabase } from '@/lib/supabase/client'

export const authOptions: AuthOptions = {
  providers: [
    // ✅ UAE Pass provider
    {
      id: 'uaepass',
      name: 'UAE Pass',
      type: 'oauth',
      authorization: 'https://id.uaepass.ae/idshub/authorize',
      token: 'https://id.uaepass.ae/idshub/token',
      userinfo: 'https://id.uaepass.ae/idshub/userinfo',
      clientId: process.env.UAE_PASS_CLIENT_ID!,
      clientSecret: process.env.UAE_PASS_CLIENT_SECRET!,
      // authorization: { params: { scope: "openid profile email" } },
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name || profile['fullname'] || '',
          email: profile.email,
          role: 'user', // 👈 UAE Pass users default to "user"
        }
      },
    },

    // ✅ Admin Credentials provider via Supabase
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },

      async authorize(credentials) {
        console.log(credentials)
        if (!credentials?.email || !credentials?.password) return null

        // Lookup user in Supabase
        const { data: user, error } = await supabase
          .from('users')
          .select('*')
          .eq('email', credentials.email)
          .single()
        console.log({ user, error })
        // console.log(user)
        if (error || !user) return null

        // Verify password
        // const isValid = await compare(credentials.password, user.encrypted_password)
        // console.log(isValid)
        // if (!isValid) return null

        return {
          id: user.id, // This must be a string!
          email: user.email,
          name: user.full_name || user.username || user.email,
          image: user.avatar_url,
          role: user.role || 'user', // Custom property
        }
      },
    }),
  ],

  // ✅ Pass role/id through JWT → Session
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },

  pages: {
    signIn: '/login', // custom login page (shadcn UI)
  },
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
