"use client"

import type { Transaction } from "@/lib/storage"
import { calculations } from "@/lib/calculations"

interface ReportTableProps {
  transactions: Transaction[]
}

export default function ReportTable({ transactions }: ReportTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-lg bg-white p-8 text-center shadow-sm">
        <p className="text-gray-600">Tidak ada data transaksi untuk periode ini.</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Tanggal</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Tipe</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Kategori</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Jumlah</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{calculations.formatDate(transaction.date)}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                      transaction.type === "income" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {transaction.type === "income" ? "Pemasukan" : "Pengeluaran"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{transaction.category}</td>
                <td className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                  {calculations.formatCurrency(transaction.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
