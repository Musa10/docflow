import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
      accessToken?: string
    } & DefaultSession["user"]
  }

  interface User {
    id: string
    role: string
    name?: string | null
    email: string
  }

  interface JWT {
    id?: string
    role?: string
  }
}
