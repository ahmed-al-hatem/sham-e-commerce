// LocalStorage persistence helpers with type safety

const STORAGE_KEYS = {
  CART: 'sham_cart',
  WISHLIST: 'sham_wishlist',
  CURRENCY: 'sham_currency',
  USER: 'sham_user',
  ORDERS: 'sham_orders',
} as const

type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS]

// Safe JSON parse with fallback
function safeJsonParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback
  try {
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

// Generic storage helpers
export function getStorageItem<T>(key: StorageKey, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const item = localStorage.getItem(key)
    return safeJsonParse(item, fallback)
  } catch {
    return fallback
  }
}

export function setStorageItem<T>(key: StorageKey, value: T): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }
}

export function removeStorageItem(key: StorageKey): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Failed to remove from localStorage:', error)
  }
}

// Typed storage accessors
import type { CartItem, Product, Order, User } from './types'
import type { CurrencyCode } from './currency'

export const storage = {
  // Cart
  getCart: (): CartItem[] => getStorageItem(STORAGE_KEYS.CART, []),
  setCart: (cart: CartItem[]) => setStorageItem(STORAGE_KEYS.CART, cart),
  clearCart: () => removeStorageItem(STORAGE_KEYS.CART),

  // Wishlist
  getWishlist: (): Product[] => getStorageItem(STORAGE_KEYS.WISHLIST, []),
  setWishlist: (wishlist: Product[]) => setStorageItem(STORAGE_KEYS.WISHLIST, wishlist),
  clearWishlist: () => removeStorageItem(STORAGE_KEYS.WISHLIST),

  // Currency
  getCurrency: (): CurrencyCode => getStorageItem(STORAGE_KEYS.CURRENCY, 'SAR' as CurrencyCode),
  setCurrency: (currency: CurrencyCode) => setStorageItem(STORAGE_KEYS.CURRENCY, currency),

  // User
  getUser: (): User | null => getStorageItem(STORAGE_KEYS.USER, null),
  setUser: (user: User | null) => {
    if (user) {
      setStorageItem(STORAGE_KEYS.USER, user)
    } else {
      removeStorageItem(STORAGE_KEYS.USER)
    }
  },
  clearUser: () => removeStorageItem(STORAGE_KEYS.USER),

  // Orders
  getOrders: (): Order[] => getStorageItem(STORAGE_KEYS.ORDERS, []),
  setOrders: (orders: Order[]) => setStorageItem(STORAGE_KEYS.ORDERS, orders),
  addOrder: (order: Order) => {
    const orders = storage.getOrders()
    orders.unshift(order)
    storage.setOrders(orders)
  },
  getOrderById: (orderId: string): Order | null => {
    const orders = storage.getOrders()
    return orders.find(o => o.id === orderId) || null
  },
  clearOrders: () => removeStorageItem(STORAGE_KEYS.ORDERS),
}
