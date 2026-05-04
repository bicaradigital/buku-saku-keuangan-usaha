"use client"

import type React from "react"

import { useState } from "react"
import { storage, type User } from "@/lib/storage"

interface LoginFormProps {
  onSuccess: (user: User) => void
  onToggleMode: () => void
}

export default function LoginForm({ onSuccess, onToggleMode }: LoginFormProps) {
  const [nickname, setNickname] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      if (!nickname) {
        throw new Error("Nickname harus diisi")
      }

      const user = storage.loginByNickname(nickname)
      if (!user) {
        throw new Error("Nickname tidak ditemukan")
      }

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
        <label className="block text-sm font-medium text-gray-700">Nickname</label>
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          className="mt-1 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
          placeholder="Masukkan nickname Anda"
          disabled={isLoading}
        />
      </div>

      {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-lg bg-primary-red py-2 font-semibold text-white hover:bg-primary-red-600 disabled:opacity-50"
      >
        {isLoading ? "Login..." : "Login"}
      </button>

      <p className="text-center text-sm text-gray-600">
        Belum punya akun?{" "}
        <button type="button" onClick={onToggleMode} className="font-semibold text-primary-red hover:underline">
          Daftar
        </button>
      </p>
    </form>
  )
}
