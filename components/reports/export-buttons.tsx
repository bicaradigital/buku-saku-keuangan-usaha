"use client"

import type { Transaction } from "@/lib/storage"
import { calculations } from "@/lib/calculations"
import { pdfGenerator } from "@/lib/pdf-generator"
import { csvGenerator } from "@/lib/csv-generator"
import { FileDown, Download } from 'lucide-react'

interface ExportButtonsProps {
  transactions: Transaction[]
  period: "daily" | "weekly" | "monthly"
}

export default function ExportButtons({ transactions, period }: ExportButtonsProps) {
  const handleExportPDF = () => {
    pdfGenerator.downloadPDF(transactions, period)
  }

  const handleExportCSV = () => {
    csvGenerator.downloadCSV(transactions, "Laporan_Keuangan")
  }

  return (
    <div className="flex gap-2 flex-wrap">
      <button
        onClick={handleExportPDF}
        disabled={transactions.length === 0}
        className="flex items-center justify-center gap-2 rounded-lg bg-primary-red px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm md:text-base md:px-6 md:py-3"
        title="Unduh laporan sebagai PDF"
      >
        <FileDown size={18} className="md:w-5 md:h-5" />
        Unduh PDF
      </button>
      
      <button
        onClick={handleExportCSV}
        disabled={transactions.length === 0}
        className="flex items-center justify-center gap-2 rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-white hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm md:text-base md:px-6 md:py-3"
        title="Unduh laporan sebagai CSV"
      >
        <Download size={18} className="md:w-5 md:h-5" />
        Unduh CSV
      </button>
    </div>
  )
}
