"use client"

import { calculations } from "@/lib/calculations"
import { TrendingUp, TrendingDown, PiggyBank, Target } from "lucide-react"

interface FinancialSummaryProps {
  income: number
  expense: number
  profitLoss: number
  reserve: number
}

export default function FinancialSummary({ income, expense, profitLoss, reserve }: FinancialSummaryProps) {
  const cards = [
    {
      title: "Pemasukan",
      amount: income,
      icon: TrendingUp,
      color: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      title: "Pengeluaran",
      amount: expense,
      icon: TrendingDown,
      color: "bg-red-50",
      textColor: "text-red-600",
    },
    {
      title: "Laba/Rugi",
      amount: profitLoss,
      icon: Target,
      color: profitLoss >= 0 ? "bg-blue-50" : "bg-orange-50",
      textColor: profitLoss >= 0 ? "text-blue-600" : "text-orange-600",
    },
    {
      title: "Tabungan",
      amount: reserve,
      icon: PiggyBank,
      color: "bg-golden-50",
      textColor: "text-golden",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon

        return (
          <div key={index} className={`rounded-2xl ${card.color} border border-gray-200 p-6`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{card.title}</p>
                <p className="mt-2 text-2xl font-bold text-gray-900">{calculations.formatCurrency(card.amount)}</p>
              </div>
              <Icon className={`${card.textColor} h-12 w-12 opacity-80`} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
