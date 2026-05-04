"use client"

import type React from "react"

import { useState } from "react"
import { storage, type User } from "@/lib/storage"

interface RegisterFormProps {
  onSuccess: (user: User) => void
  onToggleMode: () => void
}

export default function RegisterForm({ onSuccess, onToggleMode }: RegisterFormProps) {
  const [email, setEmail] = useState("")
  const [nickname, setNickname] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      if (!email || !nickname) {
        throw new Error("Email dan nickname harus diisi")
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Format email tidak valid")
      }

      if (nickname.length < 3) {
        throw new Error("Nickname minimal 3 karakter")
      }

      const user = storage.registerUser(email, nickname)
      onSuccess(user)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
          placeholder="nama@email.com"
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Nickname</label>
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          className="mt-1 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
          placeholder="Nickname Anda"
          disabled={isLoading}
        />
      </div>

      {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-lg bg-primary-red py-2 font-semibold text-white hover:bg-primary-red-600 disabled:opacity-50"
      >
        {isLoading ? "Mendaftar..." : "Daftar"}
      </button>

      <p className="text-center text-sm text-gray-600">
        Sudah punya akun?{" "}
        <button type="button" onClick={onToggleMode} className="font-semibold text-primary-red hover:underline">
          Login
        </button>
      </p>
    </form>
  )
}
