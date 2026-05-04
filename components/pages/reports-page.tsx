"use client"

import { useState, useEffect } from "react"
import { storage, type Transaction } from "@/lib/storage"
import { calculations } from "@/lib/calculations"
import ReportFilters from "@/components/reports/report-filters"
import ReportTable from "@/components/reports/report-table"
import ExportButtons from "@/components/reports/export-buttons"
import ImportExcel from "@/components/reports/import-excel"

export default function ReportsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("monthly")
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const [startDate, endDate] = calculations.getDateRange(period)
    const trans = storage.getTransactions(undefined, startDate, endDate)
    setTransactions(trans.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
  }, [period, refreshKey])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Laporan Keuangan</h1>
        <p className="mt-1 text-gray-600">Lihat laporan dan ekspor data keuangan Anda</p>
      </div>

      {/* Filters and Import */}
      <div className="grid gap-4 md:grid-cols-2">
        <ReportFilters period={period} onPeriodChange={setPeriod} />
        <ImportExcel onSuccess={() => setRefreshKey((k) => k + 1)} />
      </div>

      {/* Report Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-600">Total Pemasukan</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {calculations.formatCurrency(calculations.calculateTotalIncome(transactions))}
          </p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-600">Total Pengeluaran</p>
          <p className="mt-2 text-2xl font-bold text-red-600">
            {calculations.formatCurrency(calculations.calculateTotalExpense(transactions))}
          </p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-600">Laba/Rugi</p>
          <p
            className={`mt-2 text-2xl font-bold ${
              calculations.calculateProfitLoss(transactions) >= 0 ? "text-blue-600" : "text-orange-600"
            }`}
          >
            {calculations.formatCurrency(calculations.calculateProfitLoss(transactions))}
          </p>
        </div>
      </div>

      {/* Export Buttons */}
      <ExportButtons transactions={transactions} period={period} />

      {/* Report Table */}
      <ReportTable transactions={transactions} />
    </div>
  )
}
