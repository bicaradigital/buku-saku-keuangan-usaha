import { Transaction } from "./storage"
import { calculations } from "./calculations"

export const pdfGenerator = {
  generatePDFBlob: (
    transactions: Transaction[],
    period: "daily" | "weekly" | "monthly"
  ): Blob => {
    const income = transactions.filter((t) => t.type === "income")
    const expense = transactions.filter((t) => t.type === "expense")
    const totalIncome = calculations.calculateTotalIncome(income)
    const totalExpense = calculations.calculateTotalExpense(expense)
    const profitLoss = totalIncome - totalExpense

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Laporan Keuangan Resep MOM</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: white;
            color: #333;
            line-height: 1.6;
            padding: 20px;
          }
          .container {
            max-width: 900px;
            margin: 0 auto;
            background: white;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #B91C1C;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .header h1 {
            color: #B91C1C;
            font-size: 28px;
            margin: 10px 0;
            font-weight: bold;
          }
          .header p {
            color: #666;
            font-size: 14px;
            margin: 5px 0;
          }
          .info-box {
            background: #FEF3C7;
            border-left: 4px solid #FBBF24;
            padding: 15px;
            margin-bottom: 25px;
            border-radius: 4px;
          }
          .info-box p {
            margin: 5px 0;
            font-size: 13px;
          }
          .summary-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 15px;
            margin-bottom: 30px;
          }
          .summary-card {
            background: #f5f5f5;
            border-left: 4px solid #B91C1C;
            padding: 15px;
            border-radius: 4px;
          }
          .summary-card h3 {
            color: #666;
            font-size: 12px;
            font-weight: normal;
            text-transform: uppercase;
            margin-bottom: 10px;
            letter-spacing: 0.5px;
          }
          .summary-card .amount {
            font-size: 18px;
            font-weight: bold;
            font-family: 'Courier New', monospace;
          }
          .summary-card.income .amount { color: #16a34a; }
          .summary-card.expense .amount { color: #dc2626; }
          .summary-card.profit .amount {
            color: ${profitLoss >= 0 ? "#16a34a" : "#dc2626"};
          }
          .section-title {
            font-size: 14px;
            font-weight: bold;
            color: #B91C1C;
            margin: 25px 0 15px 0;
            border-bottom: 2px solid #B91C1C;
            padding-bottom: 8px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
            font-size: 12px;
          }
          table thead {
            background: #B91C1C;
            color: white;
          }
          table th {
            padding: 12px 10px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #B91C1C;
          }
          table td {
            padding: 10px;
            border: 1px solid #e0e0e0;
          }
          table tbody tr:nth-child(even) {
            background: #f9f9f9;
          }
          .amount-cell {
            text-align: right;
            font-family: 'Courier New', monospace;
          }
          .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            font-size: 11px;
            color: #999;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>BUKU SAKU KEUANGAN</h1>
            <h1 style="color: #B91C1C; font-size: 24px;">RESEP MOM</h1>
            <p>Laporan Periode ${
              period === "daily" ? "Harian" : period === "weekly" ? "Mingguan" : "Bulanan"
            }</p>
          </div>

          <div class="info-box">
            <p><strong>Tanggal Laporan:</strong> ${new Date().toLocaleDateString("id-ID", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}</p>
            <p><strong>Periode:</strong> ${
              period === "daily" ? "Harian" : period === "weekly" ? "Mingguan" : "Bulanan"
            }</p>
            <p><strong>Total Transaksi:</strong> ${transactions.length} transaksi</p>
          </div>

          <div class="summary-grid">
            <div class="summary-card income">
              <h3>Total Pemasukan</h3>
              <div class="amount">${calculations.formatCurrency(totalIncome)}</div>
            </div>
            <div class="summary-card expense">
              <h3>Total Pengeluaran</h3>
              <div class="amount">${calculations.formatCurrency(totalExpense)}</div>
            </div>
            <div class="summary-card profit">
              <h3>Laba / Rugi</h3>
              <div class="amount">${
                profitLoss >= 0 ? "+" : ""
              }${calculations.formatCurrency(profitLoss)}</div>
            </div>
          </div>

          <div class="section-title">Detail Transaksi</div>
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Tipe</th>
                <th>Kategori</th>
                <th>Deskripsi</th>
                <th style="text-align: right;">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              ${transactions
                .map(
                  (t) => `
                <tr>
                  <td>${calculations.formatDate(t.date)}</td>
                  <td>${t.type === "income" ? "Pemasukan" : "Pengeluaran"}</td>
                  <td><strong>${t.category}</strong></td>
                  <td>${t.description || "-"}</td>
                  <td class="amount-cell">${calculations.formatCurrency(t.amount)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>

          <div class="footer">
            <p>Dokumen ini dibuat secara otomatis oleh Buku Saku Keuangan Resep MOM</p>
            <p>Generated: ${new Date().toLocaleString("id-ID")}</p>
          </div>
        </div>
      </body>
      </html>
    `

    return new Blob([htmlContent], { type: "text/html;charset=utf-8;" })
  },

  downloadPDF: (
    transactions: Transaction[],
    period: "daily" | "weekly" | "monthly"
  ) => {
    try {
      const income = transactions.filter((t) => t.type === "income")
      const expense = transactions.filter((t) => t.type === "expense")
      const totalIncome = calculations.calculateTotalIncome(income)
      const totalExpense = calculations.calculateTotalExpense(expense)
      const profitLoss = totalIncome - totalExpense

      const htmlContent = `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Laporan Keuangan Resep MOM</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          @page { size: A4; margin: 10mm; }
          @media print { body { margin: 0; padding: 0; } }
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: white;
            color: #333;
            line-height: 1.6;
          }
          .container {
            max-width: 900px;
            background: white;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #B91C1C;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .header h1 {
            color: #B91C1C;
            font-size: 28px;
            margin: 10px 0;
            font-weight: bold;
          }
          .header p {
            color: #666;
            font-size: 14px;
            margin: 5px 0;
          }
          .info-box {
            background: #FEF3C7;
            border-left: 4px solid #FBBF24;
            padding: 15px;
            margin-bottom: 25px;
            border-radius: 4px;
          }
          .info-box p {
            margin: 5px 0;
            font-size: 13px;
          }
          .summary-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 15px;
            margin-bottom: 30px;
          }
          .summary-card {
            background: #f5f5f5;
            border-left: 4px solid #B91C1C;
            padding: 15px;
            border-radius: 4px;
          }
          .summary-card h3 {
            color: #666;
            font-size: 12px;
            font-weight: normal;
            text-transform: uppercase;
            margin-bottom: 10px;
          }
          .summary-card .amount {
            font-size: 18px;
            font-weight: bold;
            font-family: monospace;
          }
          .summary-card.income .amount { color: #16a34a; }
          .summary-card.expense .amount { color: #dc2626; }
          .summary-card.profit .amount { color: ${profitLoss >= 0 ? "#16a34a" : "#dc2626"}; }
          .section-title {
            font-size: 14px;
            font-weight: bold;
            color: #B91C1C;
            margin: 25px 0 15px 0;
            border-bottom: 2px solid #B91C1C;
            padding-bottom: 8px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 11px;
            margin: 15px 0;
          }
          table thead {
            background: #B91C1C;
            color: white;
          }
          table th {
            padding: 10px;
            text-align: left;
            font-weight: bold;
            border: 1px solid #B91C1C;
          }
          table td {
            padding: 8px;
            border: 1px solid #e0e0e0;
          }
          table tbody tr:nth-child(even) {
            background: #f9f9f9;
          }
          .amount-cell {
            text-align: right;
            font-family: monospace;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #ddd;
            font-size: 10px;
            color: #999;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>BUKU SAKU KEUANGAN</h1>
            <h1 style="color: #B91C1C; font-size: 24px;">RESEP MOM</h1>
            <p>Laporan Periode ${
              period === "daily" ? "Harian" : period === "weekly" ? "Mingguan" : "Bulanan"
            }</p>
          </div>

          <div class="info-box">
            <p><strong>Tanggal Laporan:</strong> ${new Date().toLocaleDateString("id-ID", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}</p>
            <p><strong>Periode:</strong> ${
              period === "daily" ? "Harian" : period === "weekly" ? "Mingguan" : "Bulanan"
            }</p>
            <p><strong>Total Transaksi:</strong> ${transactions.length} transaksi</p>
          </div>

          <div class="summary-grid">
            <div class="summary-card income">
              <h3>Total Pemasukan</h3>
              <div class="amount">${calculations.formatCurrency(totalIncome)}</div>
            </div>
            <div class="summary-card expense">
              <h3>Total Pengeluaran</h3>
              <div class="amount">${calculations.formatCurrency(totalExpense)}</div>
            </div>
            <div class="summary-card profit">
              <h3>Laba / Rugi</h3>
              <div class="amount">${
                profitLoss >= 0 ? "+" : ""
              }${calculations.formatCurrency(profitLoss)}</div>
            </div>
          </div>

          <div class="section-title">Detail Transaksi</div>
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Tipe</th>
                <th>Kategori</th>
                <th>Deskripsi</th>
                <th style="text-align: right;">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              ${transactions
                .map(
                  (t) => `
                <tr>
                  <td>${calculations.formatDate(t.date)}</td>
                  <td>${t.type === "income" ? "Pemasukan" : "Pengeluaran"}</td>
                  <td><strong>${t.category}</strong></td>
                  <td>${t.description || "-"}</td>
                  <td class="amount-cell">${calculations.formatCurrency(t.amount)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>

          <div class="footer">
            <p>Dokumen ini dibuat secara otomatis oleh Buku Saku Keuangan Resep MOM</p>
            <p>Generated: ${new Date().toLocaleString("id-ID")}</p>
          </div>
        </div>
      </body>
      </html>
    `

      const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" })
      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = `Laporan_Keuangan_${new Date().toISOString().split("T")[0]}.html`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(link.href)

      console.log("[v0] PDF downloaded successfully")
    } catch (err) {
      console.log("[v0] PDF download error:", err)
      alert("Gagal membuat laporan PDF")
    }
  },
}
