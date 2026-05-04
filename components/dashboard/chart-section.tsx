"use client"

import { useState, useMemo } from "react"
import { storage } from "@/lib/storage"
import { calculations } from "@/lib/calculations"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function ChartSection() {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("monthly")

  const chartData = useMemo(() => {
    const [startDate, endDate] = calculations.getDateRange(period)
    const transactions = storage.getTransactions(undefined, startDate, endDate)
    const grouped = calculations.groupTransactionsByDate(transactions)

    return Object.entries(grouped)
      .map(([date, { income, expense }]) => ({
        date: date.split("-").reverse().join("/"),
        income,
        expense,
      }))
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [period])

  return (
    <div className="space-y-6">
      {/* Chart Controls */}
      <div className="flex gap-2">
        {(["daily", "weekly", "monthly"] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`rounded-lg px-4 py-2 font-medium transition-colors ${
              period === p ? "bg-primary-red text-white" : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {p === "daily" ? "Harian" : p === "weekly" ? "Mingguan" : "Bulanan"}
          </button>
        ))}
      </div>

      {/* Line Chart */}
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">Tren Keuangan</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="income" stroke="#10B981" name="Pemasukan" />
            <Line type="monotone" dataKey="expense" stroke="#EF4444" name="Pengeluaran" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">Perbandingan Pemasukan & Pengeluaran</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#10B981" name="Pemasukan" />
            <Bar dataKey="expense" fill="#EF4444" name="Pengeluaran" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
