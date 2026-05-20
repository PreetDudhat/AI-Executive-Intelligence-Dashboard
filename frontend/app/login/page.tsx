"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import api from "@/services/api"
import axios, { AxiosError } from "axios"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await api.post("/auth/login", {
        username: email,
        password,
      })

      const token = response.data.access_token
      localStorage.setItem("token", token)
      router.push("/dashboard")

    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const axiosErr = err as AxiosError<{ detail: string }>
        setError(axiosErr.response?.data?.detail || "Login failed")
      } else {
        setError("Login failed")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    
    <main className="min-h-screen flex items-center justify-center">
      
      <div className="bg-white p-10 rounded-2xl shadow w-[400px]">

        <h1 className="text-3xl font-bold mb-6">Executive Login</h1>

        {error && (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        )}

        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            required
          />

          <input
            className="w-full border p-3 rounded-lg"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white p-3 rounded-lg disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        
        </form>

      </div>
    
    </main>
  )
}