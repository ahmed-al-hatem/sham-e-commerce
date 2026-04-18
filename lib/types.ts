export interface Product {
  id: string
  name: string
  nameEn?: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  categorySlug: string
  rating: number
  reviewCount: number
  inStock: boolean
  isNew?: boolean
  isBestSeller?: boolean
  ingredients?: string[]
  benefits?: string[]
  usage?: string
  weight?: string
  variants?: ProductVariant[]
}

export interface ProductVariant {
  id: string
  name: string
  price: number
  inStock: boolean
}

export interface Category {
  id: string
  name: string
  nameEn: string
  slug: string
  description: string
  image: string
  productCount: number
}

export interface CartItem {
  product: Product
  quantity: number
  variant?: ProductVariant
}

export interface Review {
  id: string
  userName: string
  rating: number
  comment: string
  date: string
  verified: boolean
}

export interface User {
  id: string
  name: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  addresses: Address[]
  loyaltyPoints: number
  createdAt: string
}

export interface Address {
  id: string
  name: string
  street: string
  city: string
  area?: string
  country: string
  postalCode?: string
  phone: string
  isDefault: boolean
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: 'تم استلام الطلب',
  processing: 'قيد المعالجة',
  shipped: 'تم الشحن',
  delivered: 'تم التسليم',
  cancelled: 'ملغي',
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  subtotal: number
  discount?: number
  couponCode?: string
  shipping: number
  status: OrderStatus
  statusAr: string
  date: string
  address: Address
  customerInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  paymentMethod: string
  paymentMethodAr: string
  currency: string
  trackingNumber?: string
  notes?: string
}
