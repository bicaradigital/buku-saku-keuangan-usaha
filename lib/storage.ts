const isBrowser = typeof window !== "undefined"

// Local storage utilities for data persistence
export interface User {
  id: string
  email: string
  nickname: string
  createdAt: string
}

export interface Transaction {
  id: string
  type: "income" | "expense"
  category: string
  amount: number
  description: string
  date: string
  productId?: string
}

export interface Product {
  id: string
  name: string
  hpp: number
  sellingPrice: number
  createdAt: string
}

export interface FinancialData {
  userId: string
  transactions: Transaction[]
  products: Product[]
  profitReserve: number
}

const STORAGE_KEY = "resep_mom_finance_"
const USER_KEY = "resep_mom_user"

export const storage = {
  // User management
  registerUser: (email: string, nickname: string): User => {
    const user: User = {
      id: Math.random().toString(36).substring(7),
      email,
      nickname,
      createdAt: new Date().toISOString(),
    }
    if (isBrowser) {
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    }
    return user
  },

  getCurrentUser: (): User | null => {
    if (!isBrowser) {
      return null
    }
    const user = localStorage.getItem(USER_KEY)
    return user ? JSON.parse(user) : null
  },

  loginByNickname: (nickname: string): User | null => {
    const user = storage.getCurrentUser()
    return user && user.nickname === nickname ? user : null
  },

  logout: () => {
    if (isBrowser) {
      localStorage.removeItem(USER_KEY)
    }
  },

  // Financial data management
  getFinancialData: (): FinancialData => {
    const user = storage.getCurrentUser()
    if (!user) throw new Error("No user logged in")

    if (!isBrowser) {
      return {
        userId: user.id,
        transactions: [],
        products: [],
        profitReserve: 0,
      }
    }

    const key = STORAGE_KEY + user.id
    const data = localStorage.getItem(key)
    return data
      ? JSON.parse(data)
      : {
          userId: user.id,
          transactions: [],
          products: [],
          profitReserve: 0,
        }
  },

  saveFinancialData: (data: FinancialData) => {
    if (isBrowser) {
      const key = STORAGE_KEY + data.userId
      localStorage.setItem(key, JSON.stringify(data))
    }
  },

  // Transaction operations
  addTransaction: (transaction: Omit<Transaction, "id">): Transaction => {
    const data = storage.getFinancialData()
    const newTransaction: Transaction = {
      ...transaction,
      id: Math.random().toString(36).substring(7),
    }
    data.transactions.push(newTransaction)
    storage.saveFinancialData(data)
    return newTransaction
  },

  updateTransaction: (id: string, updates: Partial<Transaction>) => {
    const data = storage.getFinancialData()
    const index = data.transactions.findIndex((t) => t.id === id)
    if (index !== -1) {
      data.transactions[index] = { ...data.transactions[index], ...updates }
      storage.saveFinancialData(data)
    }
  },

  deleteTransaction: (id: string) => {
    const data = storage.getFinancialData()
    data.transactions = data.transactions.filter((t) => t.id !== id)
    storage.saveFinancialData(data)
  },

  getTransactions: (type?: "income" | "expense", startDate?: string, endDate?: string) => {
    const data = storage.getFinancialData()
    let filtered = data.transactions

    if (type) {
      filtered = filtered.filter((t) => t.type === type)
    }

    if (startDate && endDate) {
      filtered = filtered.filter((t) => t.date >= startDate && t.date <= endDate)
    }

    return filtered
  },

  // Product operations
  addProduct: (product: Omit<Product, "id" | "createdAt">): Product => {
    const data = storage.getFinancialData()
    const newProduct: Product = {
      ...product,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date().toISOString(),
    }
    data.products.push(newProduct)
    storage.saveFinancialData(data)
    return newProduct
  },

  updateProduct: (id: string, updates: Partial<Product>) => {
    const data = storage.getFinancialData()
    const index = data.products.findIndex((p) => p.id === id)
    if (index !== -1) {
      data.products[index] = { ...data.products[index], ...updates }
      storage.saveFinancialData(data)
    }
  },

  deleteProduct: (id: string) => {
    const data = storage.getFinancialData()
    data.products = data.products.filter((p) => p.id !== id)
    storage.saveFinancialData(data)
  },

  getProducts: () => {
    const data = storage.getFinancialData()
    return data.products
  },

  // Profit reserve operations
  addProfitReserve: (amount: number) => {
    const data = storage.getFinancialData()
    data.profitReserve += amount
    storage.saveFinancialData(data)
  },

  getProfitReserve: () => {
    const data = storage.getFinancialData()
    return data.profitReserve
  },
}
