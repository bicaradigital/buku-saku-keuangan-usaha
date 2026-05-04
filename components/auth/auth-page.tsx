"use client"

import { useState } from "react"
import type { User } from "@/lib/storage"
import RegisterForm from "./register-form"
import LoginForm from "./login-form"

interface AuthPageProps {
  onAuthSuccess: (user: User) => void
}

export default function AuthPage({ onAuthSuccess }: AuthPageProps) {
  const [mode, setMode] = useState<"register" | "login">("login")

  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-yellow px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        {/* Logo Section */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-block">
            <img src="/logo-resep-mom.png" alt="Resep MOM" className="h-24 w-24 rounded-full object-cover" />
          </div>
          <h1 className="text-2xl font-bold text-primary-red">Buku Saku Keuangan</h1>
          <p className="mt-1 text-sm text-gray-600">Resep MOM</p>
        </div>

        {/* Form Section */}
        {mode === "register" ? (
          <RegisterForm
            onSuccess={(user) => {
              onAuthSuccess(user)
            }}
            onToggleMode={() => setMode("login")}
          />
        ) : (
          <LoginForm
            onSuccess={(user) => {
              onAuthSuccess(user)
            }}
            onToggleMode={() => setMode("register")}
          />
        )}
      </div>
    </div>
  )
}
