'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Package, Search, CheckCircle, Truck, Clock, MapPin, AlertCircle } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Order, OrderStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const statusSteps: { status: OrderStatus; label: string; icon: typeof Package }[] = [
  { status: 'pending', label: 'تم استلام الطلب', icon: CheckCircle },
  { status: 'processing', label: 'قيد المعالجة', icon: Clock },
  { status: 'shipped', label: 'تم الشحن', icon: Truck },
  { status: 'delivered', label: 'تم التسليم', icon: MapPin },
]

function getStatusIndex(status: OrderStatus): number {
  const index = statusSteps.findIndex(s => s.status === status)
  return index >= 0 ? index : 0
}

function OrderStatusTracker({ order }: { order: Order }) {
  const { formatPrice } = useStore()
  const currentIndex = getStatusIndex(order.status)

  return (
    <div className="bg-card border border-border rounded-2xl p-6 lg:p-8">
      {/* Order header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
        <div>
          <p className="text-sm text-muted-foreground mb-1">رقم الطلب</p>
          <p className="text-xl font-bold font-mono">#{order.id}</p>
        </div>
        <div className="text-left">
          <p className="text-sm text-muted-foreground mb-1">تاريخ الطلب</p>
          <p className="font-medium">{new Date(order.date).toLocaleDateString('ar-SA')}</p>
        </div>
        <Badge 
          className={cn(
            "text-sm py-1 px-3",
            order.status === 'delivered' && 'bg-olive text-background',
            order.status === 'shipped' && 'bg-primary text-primary-foreground',
            order.status === 'processing' && 'bg-amber-500 text-white',
            order.status === 'pending' && 'bg-secondary text-foreground',
            order.status === 'cancelled' && 'bg-destructive text-destructive-foreground'
          )}
        >
          {order.statusAr}
        </Badge>
      </div>

      {/* Status tracker */}
      {order.status !== 'cancelled' && (
        <div className="mb-8">
          <h3 className="font-semibold mb-6">حالة الطلب</h3>
          <div className="relative">
            {/* Progress bar */}
            <div className="absolute top-5 right-5 left-5 h-0.5 bg-border">
              <div 
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${(currentIndex / (statusSteps.length - 1)) * 100}%` }}
              />
            </div>
            
            {/* Steps */}
            <div className="relative flex justify-between">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentIndex
                const isCurrent = index === currentIndex
                const Icon = step.icon
                
                return (
                  <div key={step.status} className="flex flex-col items-center">
                    <div 
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors",
                        isCompleted 
                          ? "bg-primary border-primary text-primary-foreground" 
                          : "bg-background border-border text-muted-foreground",
                        isCurrent && "ring-4 ring-primary/20"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className={cn(
                      "text-xs mt-2 text-center max-w-16",
                      isCompleted ? "text-foreground font-medium" : "text-muted-foreground"
                    )}>
                      {step.label}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Order items */}
      <div className="mb-6">
        <h3 className="font-semibold mb-4">المنتجات</h3>
        <div className="space-y-3">
          {order.items.map((item, index) => {
            const price = item.variant?.price ?? item.product.price
            return (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 bg-secondary rounded-xl"
              >
                <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-background shrink-0">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium line-clamp-1">{item.product.name}</p>
                  {item.variant && (
                    <p className="text-xs text-muted-foreground">{item.variant.name}</p>
                  )}
                </div>
                <div className="text-left">
                  <p className="font-medium">{formatPrice(price * item.quantity)}</p>
                  <p className="text-xs text-muted-foreground">x{item.quantity}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Order summary */}
      <div className="pt-4 border-t border-border">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-3">عنوان الشحن</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>{order.customerInfo.firstName} {order.customerInfo.lastName}</p>
              <p>{order.address.street}</p>
              <p>{order.address.city}، {order.address.country}</p>
              <p dir="ltr" className="text-left">{order.customerInfo.phone}</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3">ملخص الدفع</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">المجموع الفرعي</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">الشحن</span>
                <span>{order.shipping === 0 ? 'مجاني' : formatPrice(order.shipping)}</span>
              </div>
              <div className="flex justify-between font-semibold pt-2 border-t border-border">
                <span>الإجمالي</span>
                <span className="text-primary">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TrackOrderPage() {
  const { getOrderByIdAndContact, orders } = useStore()
  const [orderId, setOrderId] = useState('')
  const [contact, setContact] = useState('')
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setNotFound(false)
    setSearchedOrder(null)
    
    if (!orderId.trim()) return

    setIsSearching(true)
    
    // Simulate search delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const orderIdClean = orderId.replace('#', '').trim()
    const order = getOrderByIdAndContact(orderIdClean, contact)
    
    if (order) {
      setSearchedOrder(order)
    } else {
      setNotFound(true)
    }
    
    setIsSearching(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold mb-2">تتبع طلبك</h1>
              <p className="text-muted-foreground">
                أدخل رقم الطلب للاطلاع على حالته
              </p>
            </div>

            {/* Search form */}
            <div className="bg-card border border-border rounded-2xl p-6 mb-8">
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="orderId" className="mb-2 block">رقم الطلب *</Label>
                    <Input 
                      id="orderId"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      placeholder="مثال: SH123456"
                      dir="ltr"
                      className="text-left font-mono"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact" className="mb-2 block">البريد أو رقم الهاتف *</Label>
                    <Input 
                      id="contact"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="example@email.com"
                      dir="ltr"
                      className="text-left"
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isSearching || !orderId.trim()}
                >
                  {isSearching ? (
                    'جاري البحث...'
                  ) : (
                    <>
                      <Search className="ml-2 h-4 w-4" />
                      بحث
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Results */}
            {searchedOrder && (
              <OrderStatusTracker order={searchedOrder} />
            )}

            {notFound && (
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="h-7 w-7 text-destructive" />
                </div>
                <h2 className="text-lg font-semibold mb-2">لم يتم العثور على الطلب</h2>
                <p className="text-muted-foreground mb-6">
                  تأكد من صحة رقم الطلب والبريد الإلكتروني أو رقم الهاتف المرتبط بالطلب
                </p>
                <Link href="/contact">
                  <Button variant="outline">تواصل مع الدعم</Button>
                </Link>
              </div>
            )}

            {/* Recent orders for logged-in users */}
            {!searchedOrder && !notFound && orders.length > 0 && (
              <div className="mt-12">
                <h2 className="text-lg font-semibold mb-4">طلباتك الأخيرة</h2>
                <div className="space-y-3">
                  {orders.slice(0, 3).map((order) => (
                    <button
                      key={order.id}
                      onClick={() => {
                        setOrderId(order.id)
                        setContact(order.customerInfo.email)
                        setSearchedOrder(order)
                        setNotFound(false)
                      }}
                      className="w-full flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors text-right"
                    >
                      <div>
                        <p className="font-mono font-medium">#{order.id}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.date).toLocaleDateString('ar-SA')}
                        </p>
                      </div>
                      <Badge 
                        className={cn(
                          order.status === 'delivered' && 'bg-olive text-background',
                          order.status === 'shipped' && 'bg-primary text-primary-foreground',
                          order.status === 'processing' && 'bg-amber-500 text-white',
                          order.status === 'pending' && 'bg-secondary text-foreground'
                        )}
                      >
                        {order.statusAr}
                      </Badge>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
