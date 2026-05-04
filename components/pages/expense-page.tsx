"use client"

import { useState, useEffect } from "react"
import { storage, type Transaction } from "@/lib/storage"
import TransactionForm from "@/components/forms/transaction-form"
import TransactionList from "@/components/transaction-list"

export default function ExpensePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [showForm, setShowForm] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const trans = storage.getTransactions("expense")
    setTransactions(trans.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
  }, [refreshKey])

  const handleAddTransaction = () => {
    setRefreshKey((k) => k + 1)
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pengeluaran</h1>
          <p className="mt-1 text-gray-600">Kelola data pengeluaran bisnis Anda</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg bg-primary-red px-6 py-2 font-semibold text-white hover:bg-primary-red-600"
        >
          + Tambah Pengeluaran
        </button>
      </div>

      {showForm && (
        <TransactionForm type="expense" onSuccess={handleAddTransaction} onCancel={() => setShowForm(false)} />
      )}

      <TransactionList transactions={transactions} type="expense" onUpdate={() => setRefreshKey((k) => k + 1)} />
    </div>
  )
}
