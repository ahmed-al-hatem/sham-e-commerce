'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { CreditCard, Banknote, Building, ShoppingBag, Check, Lock } from 'lucide-react'
import { StoreProvider, useStore } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { Empty } from '@/components/ui/empty'
import { cn } from '@/lib/utils'

const paymentMethods = [
  { id: 'cod', name: 'الدفع عند الاستلام', icon: Banknote, description: 'ادفع نقداً عند استلام طلبك' },
  { id: 'card', name: 'بطاقة ائتمان', icon: CreditCard, description: 'فيزا، ماستركارد، مدى' },
  { id: 'bank', name: 'تحويل بنكي', icon: Building, description: 'تحويل مباشر لحسابنا البنكي' },
]

function CheckoutContent() {
  const router = useRouter()
  const { cart, cartTotal, clearCart } = useStore()
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  
  const shippingCost = cartTotal >= 200 ? 0 : 25
  const total = cartTotal + shippingCost

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setOrderComplete(true)
    clearCart()
  }

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <Empty
            icon={<ShoppingBag className="h-12 w-12" />}
            title="سلة التسوق فارغة"
            description="أضف منتجات للسلة أولاً"
          >
            <Link href="/categories">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                تصفح المنتجات
              </Button>
            </Link>
          </Empty>
        </main>
        <Footer />
      </div>
    )
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <div className="text-center max-w-md px-4">
            <div className="w-20 h-20 bg-olive/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-olive" />
            </div>
            <h1 className="text-2xl font-bold mb-4">تم إرسال طلبك بنجاح!</h1>
            <p className="text-muted-foreground mb-8">
              شكراً لك! سيتم التواصل معك قريباً لتأكيد الطلب.
              <br />
              رقم الطلب: <span className="font-mono font-bold">#SH{Date.now().toString().slice(-6)}</span>
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  العودة للرئيسية
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="outline" className="w-full">
                  تتبع طلبك
                </Button>
              </Link>
            </div>
          </div>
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
            إتمام الطلب
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="lg:grid lg:grid-cols-3 lg:gap-8">
              {/* Form */}
              <div className="lg:col-span-2 space-y-8 mb-8 lg:mb-0">
                {/* Contact info */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-lg font-semibold mb-6">معلومات التواصل</h2>
                  <div className="grid gap-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="mb-2 block">الاسم الأول</Label>
                        <Input id="firstName" required placeholder="أدخل اسمك الأول" />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="mb-2 block">اسم العائلة</Label>
                        <Input id="lastName" required placeholder="أدخل اسم العائلة" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email" className="mb-2 block">البريد الإلكتروني</Label>
                      <Input id="email" type="email" required placeholder="example@email.com" />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="mb-2 block">رقم الهاتف</Label>
                      <Input id="phone" type="tel" required placeholder="+963 xxx xxx xxx" dir="ltr" className="text-left" />
                    </div>
                  </div>
                </div>

                {/* Shipping address */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-lg font-semibold mb-6">عنوان الشحن</h2>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="country" className="mb-2 block">الدولة</Label>
                      <Input id="country" required placeholder="سوريا" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city" className="mb-2 block">المدينة</Label>
                        <Input id="city" required placeholder="دمشق" />
                      </div>
                      <div>
                        <Label htmlFor="area" className="mb-2 block">المنطقة</Label>
                        <Input id="area" placeholder="اختياري" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address" className="mb-2 block">العنوان التفصيلي</Label>
                      <Textarea id="address" required placeholder="الشارع، رقم البناء، الطابق..." rows={3} />
                    </div>
                  </div>
                </div>

                {/* Payment method */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-lg font-semibold mb-6">طريقة الدفع</h2>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                    {paymentMethods.map((method) => (
                      <label
                        key={method.id}
                        className={cn(
                          "flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all",
                          paymentMethod === method.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <RadioGroupItem value={method.id} id={method.id} />
                        <method.icon className="h-6 w-6 text-muted-foreground" />
                        <div className="flex-1">
                          <p className="font-medium">{method.name}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              </div>

              {/* Order summary */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
                  <h2 className="text-lg font-semibold mb-6">ملخص الطلب</h2>
                  
                  {/* Items */}
                  <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                    {cart.map((item) => {
                      const price = item.variant?.price ?? item.product.price
                      return (
                        <div 
                          key={`${item.product.id}-${item.variant?.id || 'default'}`}
                          className="flex gap-3"
                        >
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-secondary shrink-0">
                            <Image
                              src={item.product.images[0]}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                            <span className="absolute -top-1 -left-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                              {item.quantity}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm line-clamp-2">{item.product.name}</p>
                            {item.variant && (
                              <p className="text-xs text-muted-foreground">{item.variant.name}</p>
                            )}
                          </div>
                          <p className="font-medium text-sm">{price * item.quantity} ر.س</p>
                        </div>
                      )
                    })}
                  </div>
                  
                  <div className="space-y-3 pt-4 border-t border-border mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">المجموع الفرعي</span>
                      <span>{cartTotal} ر.س</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">الشحن</span>
                      <span>{shippingCost === 0 ? 'مجاني' : `${shippingCost} ر.س`}</span>
                    </div>
                    <div className="flex justify-between font-semibold pt-3 border-t border-border">
                      <span>الإجمالي</span>
                      <span className="text-primary text-lg">{total} ر.س</span>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg rounded-xl"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      'جاري المعالجة...'
                    ) : (
                      <>
                        <Lock className="ml-2 h-5 w-5" />
                        تأكيد الطلب
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    بإتمام الطلب أنت توافق على شروط الاستخدام وسياسة الخصوصية
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <StoreProvider>
      <CheckoutContent />
    </StoreProvider>
  )
}
