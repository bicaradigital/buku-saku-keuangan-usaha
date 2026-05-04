"use client"

import { useState } from "react"
import type { User } from "@/lib/storage"
import DashboardPage from "./pages/dashboard-page"
import IncomePage from "./pages/income-page"
import ExpensePage from "./pages/expense-page"
import ProductsPage from "./pages/products-page"
import ReportsPage from "./pages/reports-page"
import ProfitReservePage from "./pages/profit-reserve-page"
import Sidebar from "./sidebar"

interface DashboardLayoutProps {
  user: User
  onLogout: () => void
}

type PageType = "dashboard" | "income" | "expense" | "products" | "reports" | "reserve"

export default function DashboardLayout({ user, onLogout }: DashboardLayoutProps) {
  const [currentPage, setCurrentPage] = useState<PageType>("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />
      case "income":
        return <IncomePage />
      case "expense":
        return <ExpensePage />
      case "products":
        return <ProductsPage />
      case "reports":
        return <ReportsPage />
      case "reserve":
        return <ProfitReservePage />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="flex min-h-screen bg-warm-yellow">
      {/* Sidebar */}
      <Sidebar
        user={user}
        currentPage={currentPage}
        onPageChange={(page) => {
          setCurrentPage(page)
          setSidebarOpen(false)
        }}
        onLogout={onLogout}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-6">{renderPage()}</div>
      </main>
    </div>
  )
}
