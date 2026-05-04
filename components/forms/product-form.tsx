"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { storage, type Product } from "@/lib/storage"
import { calculations } from "@/lib/calculations"
import { X } from "lucide-react"

interface ProductFormProps {
  product: Product | null
  onSuccess: () => void
  onCancel: () => void
}

export default function ProductForm({ product, onSuccess, onCancel }: ProductFormProps) {
  const [name, setName] = useState("")
  const [hpp, setHpp] = useState("")
  const [sellingPrice, setSellingPrice] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (product) {
      setName(product.name)
      setHpp(product.hpp.toString())
      setSellingPrice(product.sellingPrice.toString())
    }
  }, [product])

  const margin =
    hpp && sellingPrice
      ? calculations.calculateProductMargin(Number.parseFloat(hpp), Number.parseFloat(sellingPrice))
      : 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (!name || !hpp || !sellingPrice) {
        throw new Error("Semua field harus diisi")
      }

      const hppValue = Number.parseFloat(hpp)
      const sellingValue = Number.parseFloat(sellingPrice)

      if (isNaN(hppValue) || isNaN(sellingValue) || hppValue <= 0 || sellingValue <= 0) {
        throw new Error("Harga harus lebih dari 0")
      }

      if (product) {
        storage.updateProduct(product.id, {
          name,
          hpp: hppValue,
          sellingPrice: sellingValue,
        })
      } else {
        storage.addProduct({
          name,
          hpp: hppValue,
          sellingPrice: sellingValue,
        })
      }

      onSuccess()
    } catch (err) {
      alert(err instanceof Error ? err.message : "Terjadi kesalahan")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{product ? "Edit Produk" : "Tambah Produk"}</h3>
        <button onClick={onCancel} className="text-gray-600 hover:text-gray-900">
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nama Produk</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama produk"
            className="mt-2 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">HPP (Rp)</label>
          <input
            type="number"
            value={hpp}
            onChange={(e) => setHpp(e.target.value)}
            placeholder="0"
            className="mt-2 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Harga Jual (Rp)</label>
          <input
            type="number"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
            placeholder="0"
            className="mt-2 w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-primary-red focus:outline-none"
            disabled={isLoading}
          />
        </div>

        {hpp && sellingPrice && (
          <div className="rounded-lg bg-blue-50 p-3">
            <p className="text-sm text-gray-600">Margin Profit</p>
            <p className="text-2xl font-bold text-blue-600">{margin.toFixed(1)}%</p>
          </div>
        )}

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
