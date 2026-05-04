"use client"

import type React from "react"

import { useState } from "react"
import { storage } from "@/lib/storage"
import { X } from "lucide-react"

interface TransactionFormProps {
  type: "income" | "expense"
  onSuccess: () => void
  onCancel: () => void
}

export default function TransactionForm({ type, onSuccess, onCancel }: TransactionFormProps) {
  const [category, setCategory] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const categories = {
    income: ["Penjualan Produk", "Penjualan Lainnya", "Return/Kompensasi"],
    expense: ["Belanja Bahan", "Gaji Karyawan", "Operasional", "Lainnya"],
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      // Validate category
      if (!category || !categories[type].includes(category)) {
        throw new Error(`Kategori tidak valid untuk tipe ${type === "income" ? "pemasukan" : "pengeluaran"}`)
      }

      // Validate amount
      if (!amount) {
        throw new Error("Jumlah harus diisi")
      }

      const value = Number.parseFloat(amount)
      if (isNaN(value) || value <= 0) {
        throw new Error("Jumlah harus lebih dari 0")
      }

      // Validate date
      if (!date) {
        throw new Error("Tanggal harus diisi")
      }

      const transactionDate = new Date(date)
      if (isNaN(transactionDate.getTime())) {
        throw new Error("Format tanggal tidak valid")
      }

      const transaction = storage.addTransaction({
        type, // Explicitly set type from parameter
        category,
        amount: value,
        description: description.trim(),
        date,
      })

      console.log("[v0] Transaction added successfully:", JSON.stringify(transaction))
      setCategory("")
      setAmount("")
      setDescription("")
      setDate(new Date().toISOString().split("T")[0])
      onSuccess()
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan"
      console.log("[v0] Error adding transaction:", errorMsg)
      setError(errorMsg)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          {type === "income" ? "Tambah Pemasukan" : "Tambah Pengeluaran"}
        </h3>
        <button onClick={onCancel} className="text-gray-600 hover:text-gray-900">
          <X size={24} />
        </button>
      </div>

      {error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Kategori</label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              setError("")
            }}
            className="mt-2 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
            disabled={isLoading}
            required
          >
            <option value="">Pilih Kategori</option>
            {categories[type].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Jumlah (Rp)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value)
              setError("")
            }}
            placeholder="0"
            className="mt-2 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
            disabled={isLoading}
            min="0"
            step="1"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Tanggal</label>
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value)
              setError("")
            }}
            className="mt-2 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
            disabled={isLoading}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Keterangan (opsional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tambahkan catatan"
            className="mt-2 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
            rows={3}
            disabled={isLoading}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 rounded-lg bg-primary-red py-2 font-semibold text-white hover:bg-primary-red-600 disabled:opacity-50"
          >
            {isLoading ? "Menyimpan..." : "Simpan"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-lg border-2 border-gray-200 py-2 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  )
}
