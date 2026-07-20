'use client'

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'
import { Product, CartItem, ProductVariant, User, Order, Address, orderStatusLabels } from './types'
import { CurrencyCode, defaultCurrency, formatPrice as formatPriceUtil, getCurrencyLabel, currencies } from './currency'
import { storage } from './storage'

// ============================================
// TYPES
// ============================================

interface StoreContextType {
  // Cart
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number, variant?: ProductVariant) => void
  removeFromCart: (productId: string, variantId?: string) => void
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number

  // Wishlist
  wishlist: Product[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean

  // Currency
  currency: CurrencyCode
  setCurrency: (currency: CurrencyCode) => void
  formatPrice: (price: number) => string
  getCurrencyLabel: () => string
  availableCurrencies: typeof currencies

  // Auth
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (data: RegisterData) => Promise<boolean>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  addAddress: (address: Omit<Address, 'id'>) => void
  removeAddress: (addressId: string) => void
  setDefaultAddress: (addressId: string) => void

  // Orders
  orders: Order[]
  createOrder: (orderData: CreateOrderData) => Order
  getOrderById: (orderId: string) => Order | null
  getOrderByIdAndContact: (orderId: string, contact: string) => Order | null

  // Hydration status
  isHydrated: boolean
}

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}

interface CreateOrderData {
  customerInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  address: Omit<Address, 'id' | 'isDefault'>
  paymentMethod: string
  paymentMethodAr: string
  notes?: string
  couponCode?: string
  couponDiscountPercent?: number
}

// ============================================
// CONTEXT
// ============================================

const StoreContext = createContext<StoreContextType | undefined>(undefined)

// ============================================
// PROVIDER
// ============================================

export function StoreProvider({ children }: { children: ReactNode }) {
  // State
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<Product[]>([])
  const [currency, setCurrencyState] = useState<CurrencyCode>(defaultCurrency)
  const [user, setUser] = useState<User | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setCart(storage.getCart())
      setWishlist(storage.getWishlist())
      setCurrencyState(storage.getCurrency())
      setUser(storage.getUser())
      setOrders(storage.getOrders())
      setIsHydrated(true)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  // Persist cart changes
  useEffect(() => {
    if (isHydrated) {
      storage.setCart(cart)
    }
  }, [cart, isHydrated])

  // Persist wishlist changes
  useEffect(() => {
    if (isHydrated) {
      storage.setWishlist(wishlist)
    }
  }, [wishlist, isHydrated])

  // Persist currency changes
  useEffect(() => {
    if (isHydrated) {
      storage.setCurrency(currency)
    }
  }, [currency, isHydrated])

  // Persist user changes
  useEffect(() => {
    if (isHydrated) {
      storage.setUser(user)
    }
  }, [user, isHydrated])

  // Persist orders changes
  useEffect(() => {
    if (isHydrated) {
      storage.setOrders(orders)
    }
  }, [orders, isHydrated])

  // ============================================
  // CART METHODS
  // ============================================

  const addToCart = useCallback((product: Product, quantity = 1, variant?: ProductVariant) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.variant?.id === variant?.id
      )
      
      if (existingIndex > -1) {
        const updated = [...prev]
        updated[existingIndex].quantity += quantity
        return updated
      }
      
      return [...prev, { product, quantity, variant }]
    })
  }, [])

  const removeFromCart = useCallback((productId: string, variantId?: string) => {
    setCart(prev => prev.filter(
      item => !(item.product.id === productId && item.variant?.id === variantId)
    ))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number, variantId?: string) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(
        item => !(item.product.id === productId && item.variant?.id === variantId)
      ))
      return
    }
    
    setCart(prev => prev.map(item => 
      item.product.id === productId && item.variant?.id === variantId
        ? { ...item, quantity }
        : item
    ))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const cartTotal = cart.reduce((total, item) => {
    const price = item.variant?.price ?? item.product.price
    return total + price * item.quantity
  }, 0)

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0)

  // ============================================
  // WISHLIST METHODS
  // ============================================

  const addToWishlist = useCallback((product: Product) => {
    setWishlist(prev => {
      if (prev.some(p => p.id === product.id)) return prev
      return [...prev, product]
    })
  }, [])

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist(prev => prev.filter(p => p.id !== productId))
  }, [])

  const isInWishlist = useCallback((productId: string) => {
    return wishlist.some(p => p.id === productId)
  }, [wishlist])

  // ============================================
  // CURRENCY METHODS
  // ============================================

  const setCurrency = useCallback((newCurrency: CurrencyCode) => {
    setCurrencyState(newCurrency)
  }, [])

  const formatPrice = useCallback((price: number) => {
    return formatPriceUtil(price, currency)
  }, [currency])

  const getCurrencyLabelFn = useCallback(() => {
    return getCurrencyLabel(currency)
  }, [currency])

  // ============================================
  // AUTH METHODS
  // ============================================

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Frontend-only mock login
    void password
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const mockUser: User = {
      id: `user_${Date.now()}`,
      name: email.split('@')[0],
      firstName: email.split('@')[0],
      lastName: '',
      email,
      phone: '',
      addresses: [],
      loyaltyPoints: 100,
      createdAt: new Date().toISOString(),
    }
    
    setUser(mockUser)
    return true
  }, [])

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    // Frontend-only mock registration
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: `${data.firstName} ${data.lastName}`,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      addresses: [],
      loyaltyPoints: 50, // Welcome bonus
      createdAt: new Date().toISOString(),
    }
    
    setUser(newUser)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    storage.clearUser()
  }, [])

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null)
  }, [])

  const addAddress = useCallback((address: Omit<Address, 'id'>) => {
    setUser(prev => {
      if (!prev) return null
      const newAddress: Address = {
        ...address,
        id: `addr_${Date.now()}`,
      }
      // If this is the first address or marked as default, set it as default
      const updatedAddresses = prev.addresses.map(a => ({
        ...a,
        isDefault: address.isDefault ? false : a.isDefault,
      }))
      return {
        ...prev,
        addresses: [...updatedAddresses, newAddress],
      }
    })
  }, [])

  const removeAddress = useCallback((addressId: string) => {
    setUser(prev => {
      if (!prev) return null
      return {
        ...prev,
        addresses: prev.addresses.filter(a => a.id !== addressId),
      }
    })
  }, [])

  const setDefaultAddress = useCallback((addressId: string) => {
    setUser(prev => {
      if (!prev) return null
      return {
        ...prev,
        addresses: prev.addresses.map(a => ({
          ...a,
          isDefault: a.id === addressId,
        })),
      }
    })
  }, [])

  // ============================================
  // ORDER METHODS
  // ============================================

  const createOrder = useCallback((orderData: CreateOrderData): Order => {
    const orderId = `SH${Date.now().toString().slice(-6)}`
    const discountPercent = orderData.couponDiscountPercent ?? 0
    const discount = Math.round((cartTotal * discountPercent) / 100)
    const afterDiscount = cartTotal - discount
    const shippingCost = afterDiscount >= 200 ? 0 : 25

    const newOrder: Order = {
      id: orderId,
      items: [...cart],
      subtotal: cartTotal,
      discount,
      couponCode: orderData.couponCode,
      shipping: shippingCost,
      total: afterDiscount + shippingCost,
      status: 'pending',
      statusAr: orderStatusLabels.pending,
      date: new Date().toISOString(),
      address: {
        ...orderData.address,
        id: `addr_${Date.now()}`,
        isDefault: false,
      },
      customerInfo: orderData.customerInfo,
      paymentMethod: orderData.paymentMethod,
      paymentMethodAr: orderData.paymentMethodAr,
      currency: currency,
      notes: orderData.notes,
    }
    
    setOrders(prev => [newOrder, ...prev])
    clearCart()
    
    // Add loyalty points if user is logged in
    if (user) {
      const pointsEarned = Math.floor(cartTotal / 10)
      updateUser({ loyaltyPoints: (user.loyaltyPoints || 0) + pointsEarned })
    }
    
    return newOrder
  }, [cart, cartTotal, currency, user, clearCart, updateUser])

  const getOrderById = useCallback((orderId: string): Order | null => {
    return orders.find(o => o.id === orderId) || null
  }, [orders])

  const getOrderByIdAndContact = useCallback((orderId: string, contact: string): Order | null => {
    const order = orders.find(o => o.id === orderId)
    if (!order) return null
    
    // Verify contact matches email or phone
    const normalizedContact = contact.toLowerCase().trim()
    const matchesEmail = order.customerInfo.email.toLowerCase() === normalizedContact
    const matchesPhone = order.customerInfo.phone.replace(/\s/g, '') === contact.replace(/\s/g, '')
    
    if (matchesEmail || matchesPhone) {
      return order
    }
    return null
  }, [orders])

  // ============================================
  // CONTEXT VALUE
  // ============================================

  const value: StoreContextType = {
    // Cart
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,

    // Wishlist
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,

    // Currency
    currency,
    setCurrency,
    formatPrice,
    getCurrencyLabel: getCurrencyLabelFn,
    availableCurrencies: currencies,

    // Auth
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateUser,
    addAddress,
    removeAddress,
    setDefaultAddress,

    // Orders
    orders,
    createOrder,
    getOrderById,
    getOrderByIdAndContact,

    // Hydration
    isHydrated,
  }

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  )
}

// ============================================
// HOOK
// ============================================

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
