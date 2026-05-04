"use client"

import { useState, useEffect } from "react"
import { storage, type Product } from "@/lib/storage"
import { calculations } from "@/lib/calculations"
import ProductForm from "@/components/forms/product-form"
import { Trash2, Edit2 } from "lucide-react"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const prods = storage.getProducts()
    setProducts(prods)
  }, [refreshKey])

  const handleAddProduct = () => {
    setRefreshKey((k) => k + 1)
    setShowForm(false)
  }

  const handleDeleteProduct = (id: string) => {
    if (confirm("Yakin ingin menghapus produk ini?")) {
      storage.deleteProduct(id)
      setRefreshKey((k) => k + 1)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Produk</h1>
          <p className="mt-1 text-gray-600">Kelola HPP dan harga jual produk</p>
        </div>
        <button
          onClick={() => {
            setEditingProduct(null)
            setShowForm(!showForm)
          }}
          className="rounded-lg bg-primary-red px-6 py-2 font-semibold text-white hover:bg-primary-red-600"
        >
          + Tambah Produk
        </button>
      </div>

      {showForm && (
        <ProductForm product={editingProduct} onSuccess={handleAddProduct} onCancel={() => setShowForm(false)} />
      )}

      <div className="grid gap-4">
        {products.length === 0 ? (
          <div className="rounded-lg bg-gray-50 p-8 text-center">
            <p className="text-gray-600">Belum ada produk. Tambahkan produk pertama Anda.</p>
          </div>
        ) : (
          products.map((product) => {
            const margin = calculations.calculateProductMargin(product.hpp, product.sellingPrice)

            return (
              <div key={product.id} className="rounded-lg bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <div className="mt-2 grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">HPP</p>
                        <p className="font-semibold text-gray-900">{calculations.formatCurrency(product.hpp)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Harga Jual</p>
                        <p className="font-semibold text-gray-900">
                          {calculations.formatCurrency(product.sellingPrice)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Margin</p>
                        <p className="font-semibold text-green-600">{margin.toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 flex gap-2">
                    <button
                      onClick={() => {
                        setEditingProduct(product)
                        setShowForm(true)
                      }}
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
