"use client"

import { signIn } from "next-auth/react"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LogIn } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
      <Card className="w-full max-w-md rounded-2xl shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-slate-800">
            Welcome to DocFlow
          </CardTitle>
          <p className="text-sm text-slate-500">Sign in to continue</p>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          {/* UAE PASS button */}
          <Button
            onClick={() => signIn("uaepass", { callbackUrl: "/" })}
            className="w-full flex items-center gap-2 rounded-xl py-6 text-lg"
          >
            <LogIn className="h-5 w-5" />
            Sign in with UAE PASS
          </Button>
        </CardContent>

        <CardFooter className="flex justify-center text-xs text-slate-400">
          By signing in, you agree to our Terms & Privacy Policy.
        </CardFooter>
      </Card>
    </div>
  )
}
