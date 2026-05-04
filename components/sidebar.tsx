"use client"

import { type User, storage } from "@/lib/storage"
import { BarChart3, TrendingUp, TrendingDown, Package, FileText, PiggyBank, LogOut, Menu, X } from "lucide-react"

interface SidebarProps {
  user: User
  currentPage: string
  onPageChange: (page: string) => void
  onLogout: () => void
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ user, currentPage, onPageChange, onLogout, isOpen, onToggle }: SidebarProps) {
  const handleLogout = () => {
    storage.logout()
    onLogout()
  }

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "income", label: "Pemasukan", icon: TrendingUp },
    { id: "expense", label: "Pengeluaran", icon: TrendingDown },
    { id: "products", label: "Produk", icon: Package },
    { id: "reserve", label: "Tabungan", icon: PiggyBank },
    { id: "reports", label: "Laporan", icon: FileText },
  ]

  return (
    <>
      {/* Mobile Toggle */}
      <button onClick={onToggle} className="fixed left-4 top-4 z-50 rounded-lg bg-primary-red p-2 text-white md:hidden">
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transition-transform md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="border-b border-gray-200 px-6 py-8">
            <div className="mb-3 inline-block">
              <img src="/logo-resep-mom.png" alt="Resep MOM" className="h-12 w-12 rounded-full object-cover" />
            </div>
            <h2 className="text-lg font-bold text-primary-red">Buku Saku</h2>
            <p className="text-xs text-gray-600">Resep MOM</p>
          </div>

          {/* User Info */}
          <div className="border-b border-gray-200 px-6 py-4">
            <p className="text-xs text-gray-600">Nickname</p>
            <p className="font-semibold text-gray-900">{user.nickname}</p>
          </div>

          {/* Menu */}
          <nav className="flex-1 space-y-1 px-4 py-4">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive ? "bg-primary-red-50 text-primary-red" : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={20} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="border-t border-gray-200 p-4">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onToggle} />}
    </>
  )
}
