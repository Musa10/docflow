import { getToken } from 'next-auth/jwt'
import createMiddleware from 'next-intl/middleware'
import { NextResponse } from 'next/server'

import { routing } from './i18n/routing'

const intlMiddleware = createMiddleware(routing)

export default async function middleware(req: any) {
  const { pathname } = req.nextUrl

  const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}/, '')
  // Get user session
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })

  // Protect all /admin routes except /admin/login
  if (pathWithoutLocale.startsWith('/admin') && pathWithoutLocale !== '/admin/login') {
    if (!token) {
      return NextResponse.redirect(new URL(`/${pathname.split('/')[1]}/admin/login`, req.url))
    }
    if (token.role !== 'admin') {
      return NextResponse.redirect(new URL(`/${pathname.split('/')[1]}/unauthorized`, req.url))
    }
  }

  // Only run intl if auth didn't block
  return intlMiddleware(req)
}

export const config = {
  matcher: ['/((?!api|trpc|_next|_vercel|.*\\..*).*)', '/admin/:path*'],
}
