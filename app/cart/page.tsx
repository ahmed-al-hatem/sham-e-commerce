'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, formatPrice } = useStore()
  const shippingCost = cartTotal >= 200 ? 0 : 25
  const total = cartTotal + shippingCost

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <Empty>
            <EmptyHeader>
              <EmptyMedia>
                <ShoppingBag className="h-12 w-12" />
              </EmptyMedia>
              <EmptyTitle>سلة التسوق فارغة</EmptyTitle>
              <EmptyDescription>لم تقم بإضافة أي منتجات بعد</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Link href="/categories">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  تصفح المنتجات
                </Button>
              </Link>
            </EmptyContent>
          </Empty>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">
            سلة التسوق
          </h1>

          <div className="lg:grid lg:grid-cols-3 lg:gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4 mb-8 lg:mb-0">
              {cart.map((item) => {
                const price = item.variant?.price ?? item.product.price
                return (
                  <div 
                    key={`${item.product.id}-${item.variant?.id || 'default'}`}
                    className="flex gap-4 bg-card border border-border rounded-2xl p-4"
                  >
                    {/* Image */}
                    <Link href={`/products/${item.product.id}`} className="shrink-0">
                      <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-xl overflow-hidden bg-secondary">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1023px) 96px, 128px"
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${item.product.id}`}>
                        <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2">
                          {item.product.name}
                        </h3>
                      </Link>
                      {item.variant && (
                        <p className="text-sm text-muted-foreground mt-1">
                          الحجم: {item.variant.name}
                        </p>
                      )}
                      <p className="text-primary font-bold mt-2">{formatPrice(price)}</p>

                      {/* Quantity controls */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-border rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.variant?.id)}
                            className="p-2 hover:bg-secondary transition-colors"
                            aria-label="تقليل الكمية"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-10 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.variant?.id)}
                            className="p-2 hover:bg-secondary transition-colors"
                            aria-label="زيادة الكمية"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.variant?.id)}
                          className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                          aria-label="حذف المنتج"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
                <h2 className="text-lg font-semibold mb-6">ملخص الطلب</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">المجموع الفرعي</span>
                    <span className="font-medium">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">الشحن</span>
                    <span className="font-medium">
                      {shippingCost === 0 ? (
                        <span className="text-olive">مجاني</span>
                      ) : (
                        formatPrice(shippingCost)
                      )}
                    </span>
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-xs text-muted-foreground">
                      أضف {formatPrice(200 - cartTotal)} للحصول على شحن مجاني
                    </p>
                  )}
                  <div className="pt-4 border-t border-border">
                    <div className="flex justify-between">
                      <span className="font-semibold">الإجمالي</span>
                      <span className="font-bold text-lg text-primary">{formatPrice(total)}</span>
                    </div>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg rounded-xl">
                    إتمام الشراء
                    <ArrowLeft className="mr-2 h-5 w-5" />
                  </Button>
                </Link>

                <Link href="/categories" className="block text-center mt-4">
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    متابعة التسوق
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
