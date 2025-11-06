"use client"

import { useState } from "react"
import { supabase } from "@/utils/supabase/client"
import { useRouter } from "next/navigation"

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) return setMessage(error.message)
      router.push("/app")
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) return setMessage(error.message)
      setMessage("Check your email to confirm account")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950 text-white">
      <div className="w-96 rounded-lg bg-neutral-900 p-6 shadow-lg">
        {/* Tabs */}
        <div className="flex justify-center mb-6 gap-4">
          <button
            className={`pb-1 transition-colors ${
              mode === "login"
                ? "border-b-2 border-indigo-500 text-indigo-400"
                : "text-gray-400 hover:text-gray-200"
            }`}
            onClick={() => setMode("login")}
          >
            Log In
          </button>
          <button
            className={`pb-1 transition-colors ${
              mode === "register"
                ? "border-b-2 border-indigo-500 text-indigo-400"
                : "text-gray-400 hover:text-gray-200"
            }`}
            onClick={() => setMode("register")}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded bg-neutral-800 p-2"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded bg-neutral-800 p-2"
          />
          <button
            type="submit"
            className="rounded bg-indigo-500 px-3 py-2 font-semibold hover:bg-indigo-400"
          >
            {mode === "login" ? "Log in" : "Sign up"}
          </button>
        </form>

        {message && <p className="mt-4 text-sm text-red-400">{message}</p>}
      </div>
    </div>
  )
}
