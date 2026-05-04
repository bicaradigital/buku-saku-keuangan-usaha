"use client"

import { useState, useEffect } from "react"
import { storage } from "@/lib/storage"
import { calculations } from "@/lib/calculations"
import FinancialSummary from "@/components/dashboard/financial-summary"
import ChartSection from "@/components/dashboard/chart-section"
import SuggestionsSection from "@/components/dashboard/suggestions-section"

export default function DashboardPage() {
  const [income, setIncome] = useState(0)
  const [expense, setExpense] = useState(0)
  const [profitLoss, setProfitLoss] = useState(0)
  const [reserve, setReserve] = useState(0)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const [startDate, endDate] = calculations.getDateRange("monthly")
    const incomeTransactions = storage.getTransactions("income", startDate, endDate)
    const expenseTransactions = storage.getTransactions("expense", startDate, endDate)

    const totalIncome = calculations.calculateTotalIncome(incomeTransactions)
    const totalExpense = calculations.calculateTotalExpense(expenseTransactions)
    const profit = totalIncome - totalExpense

    setIncome(totalIncome)
    setExpense(totalExpense)
    setProfitLoss(profit)

    const data = storage.getFinancialData()
    setReserve(data.profitReserve)
  }, [refreshKey])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600">Ringkasan keuangan bulan ini</p>
        </div>
        <button
          onClick={() => setRefreshKey((k) => k + 1)}
          title="Muat ulang data dari localStorage"
          className="rounded-lg bg-golden px-4 py-2 font-medium text-gray-900 hover:bg-golden-100 transition-colors text-sm md:text-base whitespace-nowrap"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Financial Summary */}
      <FinancialSummary income={income} expense={expense} profitLoss={profitLoss} reserve={reserve} />

      {/* Charts */}
      <ChartSection />

      {/* Suggestions */}
      <SuggestionsSection income={income} expense={expense} profitLoss={profitLoss} />
    </div>
  )
}
