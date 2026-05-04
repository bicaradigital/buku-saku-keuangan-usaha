"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { storage } from "@/lib/storage"
import { calculations } from "@/lib/calculations"
import { PiggyBank, Plus } from "lucide-react"

export default function ProfitReservePage() {
  const [reserve, setReserve] = useState(0)
  const [amount, setAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const data = storage.getFinancialData()
    setReserve(data.profitReserve)
  }, [refreshKey])

  const handleAddReserve = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const value = Number.parseFloat(amount)
      if (isNaN(value) || value <= 0) {
        throw new Error("Jumlah harus lebih dari 0")
      }

      storage.addProfitReserve(value)
      setAmount("")
      setRefreshKey((k) => k + 1)
    } catch (err) {
      alert(err instanceof Error ? err.message : "Terjadi kesalahan")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tabungan/Penyisihan</h1>
        <p className="mt-1 text-gray-600">Kelola penyisihan laba untuk tabungan bisnis</p>
      </div>

      {/* Current Reserve */}
      <div className="rounded-2xl bg-gradient-to-br from-golden-50 to-golden-100 p-8">
        <div className="flex items-center gap-4">
          <PiggyBank className="h-16 w-16 text-primary-red" />
          <div>
            <p className="text-sm text-gray-700">Total Tabungan</p>
            <p className="text-4xl font-bold text-primary-red">{calculations.formatCurrency(reserve)}</p>
          </div>
        </div>
      </div>

      {/* Add Reserve Form */}
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">Tambah Penyisihan</h3>
        <form onSubmit={handleAddReserve} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Jumlah (Rp)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Masukkan jumlah"
              className="mt-2 w-full rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-primary-red focus:outline-none"
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-red py-3 font-semibold text-white hover:bg-primary-red-600 disabled:opacity-50"
          >
            <Plus size={20} />
            {isLoading ? "Menambahkan..." : "Tambah Penyisihan"}
          </button>
        </form>
      </div>
    </div>
  )
}
