"use client"

import type React from "react"

import { AlertCircle, TrendingUp, TrendingDown, Lightbulb } from "lucide-react"
import { calculations } from "@/lib/calculations"

interface SuggestionsSectionProps {
  income: number
  expense: number
  profitLoss: number
}

export default function SuggestionsSection({ income, expense, profitLoss }: SuggestionsSectionProps) {
  const suggestions: {
    type: "warning" | "success" | "info"
    icon: React.ComponentType<{ size?: number; className?: string }>
    title: string
    message: string
  }[] = []

  // Add suggestions based on financial condition
  if (profitLoss < 0) {
    suggestions.push({
      type: "warning",
      icon: AlertCircle,
      title: "Perhatian: Rugi",
      message: `Bisnis Anda mengalami rugi ${calculations.formatCurrency(Math.abs(profitLoss))} bulan ini. Pertimbangkan untuk mengurangi pengeluaran atau meningkatkan penjualan.`,
    })
  }

  if (expense > income * 0.7) {
    suggestions.push({
      type: "warning",
      icon: TrendingDown,
      title: "Pengeluaran Tinggi",
      message: "Pengeluaran Anda sudah mencapai 70% dari pemasukan. Monitor pengeluaran untuk menjaga profitabilitas.",
    })
  }

  if (profitLoss > income * 0.3) {
    suggestions.push({
      type: "success",
      icon: TrendingUp,
      title: "Profit Sehat",
      message: `Profit margin Anda lebih dari 30%. Pertahankan performa ini dan pertimbangkan ekspansi bisnis.`,
    })
  }

  if (income === 0) {
    suggestions.push({
      type: "info",
      icon: Lightbulb,
      title: "Mulai Catat",
      message: "Mulai catat pemasukan Anda untuk mendapatkan insight keuangan yang lebih baik.",
    })
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Saran untuk Bisnis Anda</h3>

      {suggestions.length === 0 ? (
        <div className="rounded-2xl bg-blue-50 p-6 text-center">
          <p className="text-gray-600">Tidak ada saran khusus saat ini. Bisnis Anda berjalan dengan baik!</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {suggestions.map((suggestion, index) => {
            const Icon = suggestion.icon
            const colors = {
              warning: "bg-orange-50 border-orange-200 text-orange-900",
              success: "bg-green-50 border-green-200 text-green-900",
              info: "bg-blue-50 border-blue-200 text-blue-900",
            }

            return (
              <div key={index} className={`rounded-lg border p-4 ${colors[suggestion.type]}`}>
                <div className="flex gap-3">
                  <Icon size={20} className="mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">{suggestion.title}</h4>
                    <p className="mt-1 text-sm opacity-90">{suggestion.message}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
