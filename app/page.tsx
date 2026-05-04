"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { storage } from "@/lib/storage"
import AuthPage from "@/components/auth/auth-page"
import DashboardLayout from "@/components/dashboard-layout"

export default function Home() {
  const [user, setUser] = useState(storage.getCurrentUser())
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-warm-yellow">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-golden border-t-primary-red"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthPage onAuthSuccess={(newUser) => setUser(newUser)} />
  }

  return <DashboardLayout user={user} onLogout={() => setUser(null)} />
}
