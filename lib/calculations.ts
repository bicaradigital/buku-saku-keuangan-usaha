import { storage, type Transaction } from "./storage"

export const calculations = {
  // Calculate total income
  calculateTotalIncome: (transactions?: Transaction[]): number => {
    const trans = transactions || storage.getTransactions("income")
    return trans.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
  },

  // Calculate total expense
  calculateTotalExpense: (transactions?: Transaction[]): number => {
    const trans = transactions || storage.getTransactions("expense")
    return trans.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)
  },

  // Calculate profit/loss
  calculateProfitLoss: (transactions?: Transaction[]): number => {
    const trans = transactions || []
    const income = trans.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
    const expense = trans.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)
    return income - expense
  },

  // Calculate product profit margin
  calculateProductMargin: (hpp: number, sellingPrice: number): number => {
    if (hpp === 0) return 0
    return ((sellingPrice - hpp) / hpp) * 100
  },

  // Get date range
  getDateRange: (type: "daily" | "weekly" | "monthly"): [string, string] => {
    const now = new Date()
    const start = new Date()

    switch (type) {
      case "daily":
        start.setHours(0, 0, 0, 0)
        break
      case "weekly":
        const day = now.getDay()
        start.setDate(now.getDate() - day)
        start.setHours(0, 0, 0, 0)
        break
      case "monthly":
        start.setDate(1)
        start.setHours(0, 0, 0, 0)
        break
    }

    const endDate = now.toISOString().split("T")[0]
    const startDate = start.toISOString().split("T")[0]
    return [startDate, endDate]
  },

  // Group transactions by date for chart data
  groupTransactionsByDate: (transactions: Transaction[]): Record<string, { income: number; expense: number }> => {
    const grouped: Record<string, { income: number; expense: number }> = {}

    transactions.forEach((t) => {
      if (!grouped[t.date]) {
        grouped[t.date] = { income: 0, expense: 0 }
      }
      if (t.type === "income") {
        grouped[t.date].income += t.amount
      } else if (t.type === "expense") {
        grouped[t.date].expense += t.amount
      }
    })

    return grouped
  },

  // Format currency
  formatCurrency: (amount: number): string => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  },

  // Format date
  formatDate: (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  },
}
