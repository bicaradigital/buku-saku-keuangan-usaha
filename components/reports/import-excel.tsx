"use client"

import type React from "react"
import { useState, useRef } from "react"
import { storage } from "@/lib/storage"
import { Upload, Download } from "lucide-react"

interface ImportExcelProps {
  onSuccess: () => void
}

export default function ImportExcel({ onSuccess }: ImportExcelProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const parseCSV = (csvText: string): any[] => {
    const lines = csvText.trim().split("\n")
    if (lines.length < 2) return []

    const headers = lines[0].split(",").map((h) => h.trim())
    const rows: any[] = []

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim()
      if (!line) continue

      const values = line.split(",").map((v) => v.trim())
      const row: any = {}
      headers.forEach((header, index) => {
        row[header] = values[index] || ""
      })
      if (Object.values(row).some((v) => v !== "")) {
        rows.push(row)
      }
    }

    return rows
  }

  const downloadTemplate = () => {
    const template = `Tanggal,Tipe,Kategori,Jumlah,Keterangan
2025-11-12,Pemasukan,Penjualan Produk,250000,Penjualan kue tart
2025-11-12,Pengeluaran,Belanja Bahan,100000,Membeli telur dan tepung
2025-11-11,Pemasukan,Penjualan Lainnya,50000,Penjualan sisa produk
2025-11-11,Pengeluaran,Gaji Karyawan,500000,Gaji bulanan Rina
2025-11-10,Pengeluaran,Operasional,30000,Biaya listrik`

    const blob = new Blob([template], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "template_keuangan_resep_mom.csv"
    link.click()
  }

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    setError("")
    setSuccess("")

    try {
      let data: any[] = []

      if (file.name.endsWith(".csv")) {
        const text = await file.text()
        data = parseCSV(text)
      } else {
        throw new Error("Format file tidak didukung. Gunakan format CSV (.csv)")
      }

      if (!data || data.length === 0) {
        throw new Error("File kosong atau tidak valid")
      }

      const validCategories = {
        income: ["Penjualan Produk", "Penjualan Lainnya", "Return/Kompensasi"],
        expense: ["Belanja Bahan", "Gaji Karyawan", "Operasional", "Lainnya"],
      }

      let importedCount = 0
      const errors: string[] = []

      data.forEach((row: any, index: number) => {
        try {
          const tanggal = row["Tanggal"] || row["tanggal"] || row["Date"] || row["date"]
          const tipe = row["Tipe"] || row["tipe"] || row["Type"] || row["type"]
          const kategori = row["Kategori"] || row["kategori"] || row["Category"] || row["category"]
          const jumlah = row["Jumlah"] || row["jumlah"] || row["Amount"] || row["amount"]
          const keterangan = row["Keterangan"] || row["keterangan"] || row["Description"] || row["description"] || ""

          if (!tanggal || !tipe || !kategori || !jumlah) {
            errors.push(`Baris ${index + 1}: Data tidak lengkap`)
            return
          }

          const typeStr = String(tipe).toLowerCase().trim()
          let normalizedType: "income" | "expense"

          if (typeStr.includes("keluar") || typeStr.includes("pengeluaran") || typeStr.includes("expense")) {
            normalizedType = "expense"
          } else if (typeStr.includes("masuk") || typeStr.includes("pemasukan") || typeStr.includes("income")) {
            normalizedType = "income"
          } else {
            errors.push(`Baris ${index + 1}: Tipe "${tipe}" tidak dikenali (gunakan "Pemasukan" atau "Pengeluaran")`)
            return
          }

          // Validate category
          const kategoriStr = String(kategori).trim()
          if (!validCategories[normalizedType].includes(kategoriStr)) {
            errors.push(
              `Baris ${index + 1}: Kategori "${kategoriStr}" tidak valid untuk tipe "${normalizedType === "income" ? "Pemasukan" : "Pengeluaran"}"`,
            )
            return
          }

          const amount = Number.parseFloat(String(jumlah).replace(/[^0-9.-]/g, ""))
          if (isNaN(amount) || amount <= 0) {
            errors.push(`Baris ${index + 1}: Jumlah harus berupa angka positif`)
            return
          }

          let dateStr = ""
          const dateInput = String(tanggal).trim()
          const dateRegex = /(\d{4})-(\d{2})-(\d{2})/
          const match = dateInput.match(dateRegex)

          if (match) {
            dateStr = dateInput
          } else {
            const parsed = new Date(dateInput)
            if (isNaN(parsed.getTime())) {
              errors.push(`Baris ${index + 1}: Format tanggal tidak valid (gunakan YYYY-MM-DD)`)
              return
            }
            dateStr = parsed.toISOString().split("T")[0]
          }

          storage.addTransaction({
            type: normalizedType,
            category: kategoriStr,
            amount: amount,
            description: String(keterangan).trim(),
            date: dateStr,
          })

          importedCount++
        } catch (rowErr) {
          console.log("[v0] Error processing row:", rowErr)
        }
      })

      if (importedCount === 0) {
        const errorMsg = errors.length > 0 ? errors.join("\n") : "Tidak ada data yang berhasil diimport"
        throw new Error(errorMsg)
      }

      const successMsg = `Data berhasil diimport!\n✓ Berhasil: ${importedCount} baris${errors.length > 0 ? `\n⚠ Dilewatkan: ${errors.length} baris` : ""}`
      setSuccess(successMsg)
      console.log(`[v0] Import completed: ${importedCount} imported, ${errors.length} skipped`)

      setTimeout(() => {
        onSuccess()
        alert(successMsg)
      }, 300)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Gagal mengimport file"
      console.log("[v0] Import error:", errorMsg)
      setError(errorMsg)
    } finally {
      setIsLoading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <h3 className="mb-3 font-semibold text-gray-900">Import Data CSV</h3>
        {error && (
          <div className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700 whitespace-pre-wrap max-h-40 overflow-y-auto">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-3 rounded-lg bg-green-50 p-3 text-sm text-green-700 whitespace-pre-wrap">{success}</div>
        )}
        <div className="flex flex-col gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileSelect}
            disabled={isLoading}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 rounded-lg border-2 border-golden py-3 font-semibold text-gray-900 hover:bg-golden-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors w-full"
          >
            <Upload size={20} />
            {isLoading ? "Mengimport..." : "Upload File CSV"}
          </button>
          <button
            onClick={downloadTemplate}
            className="flex items-center justify-center gap-2 rounded-lg border-2 border-primary-red py-3 font-semibold text-primary-red hover:bg-red-50 transition-colors w-full"
          >
            <Download size={20} />
            Download Template
          </button>
        </div>
        <p className="mt-3 text-xs text-gray-600">
          Format: CSV dengan kolom (Tanggal, Tipe, Kategori, Jumlah, Keterangan)
        </p>
        <div className="mt-2 text-xs text-gray-500 bg-gray-50 p-2 rounded">
          <strong>Contoh Tipe:</strong> Pemasukan, Pengeluaran | <strong>Contoh Kategori:</strong> Penjualan Produk,
          Belanja Bahan, Gaji Karyawan, Operasional
        </div>
      </div>
    </div>
  )
}
