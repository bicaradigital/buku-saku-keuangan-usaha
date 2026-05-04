"use client"

import { storage, type Transaction } from "@/lib/storage"
import { calculations } from "@/lib/calculations"
import { Trash2 } from "lucide-react"

interface TransactionListProps {
  transactions: Transaction[]
  type: "income" | "expense"
  onUpdate: () => void
}

export default function TransactionList({ transactions, type, onUpdate }: TransactionListProps) {
  const handleDelete = (id: string) => {
    if (confirm("Yakin ingin menghapus transaksi ini?")) {
      storage.deleteTransaction(id)
      onUpdate()
    }
  }

  return (
    <div className="rounded-lg bg-white shadow-sm">
      {transactions.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-gray-600">
            Belum ada {type === "income" ? "pemasukan" : "pengeluaran"}. Mulai catat sekarang.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Tanggal</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Kategori</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Keterangan</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Jumlah</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{calculations.formatDate(transaction.date)}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{transaction.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{transaction.description || "-"}</td>
                  <td className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                    {calculations.formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => handleDelete(transaction.id)} className="text-red-600 hover:text-red-800">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
