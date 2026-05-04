import { Transaction } from "./storage"
import { calculations } from "./calculations"

export const csvGenerator = {
  generateCSV: (transactions: Transaction[]): string => {
    const headers = ["Tanggal", "Tipe", "Kategori", "Deskripsi", "Jumlah (IDR)"]
    
    const rows = transactions.map((t) => [
      calculations.formatDate(t.date),
      t.type === "income" ? "Pemasukan" : "Pengeluaran",
      t.category,
      t.description || "-",
      t.amount.toString(),
    ])

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map((cell) => {
            // Escape quotes and wrap in quotes if contains comma, quote, or newline
            const escaped = String(cell).replace(/"/g, '""')
            return escaped.includes(",") || escaped.includes('"') || escaped.includes("\n")
              ? `"${escaped}"`
              : escaped
          })
          .join(",")
      ),
    ].join("\n")

    return csvContent
  },

  downloadCSV: (transactions: Transaction[], filename: string = "Laporan_Keuangan") => {
    try {
      const csv = csvGenerator.generateCSV(transactions)
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = `${filename}_${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(link.href)

      console.log("[v0] CSV downloaded successfully")
    } catch (err) {
      console.log("[v0] CSV download error:", err)
      alert("Gagal mendownload file CSV")
    }
  },
}
