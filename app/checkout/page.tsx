'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { CreditCard, Banknote, Building, ShoppingBag, Check, Lock, ChevronLeft, Tag, X } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { validateCoupon, type Coupon } from '@/lib/data'
import { cn } from '@/lib/utils'

const paymentMethods = [
  { id: 'cod', nameAr: 'الدفع عند الاستلام', icon: Banknote, description: 'ادفع نقداً عند استلام طلبك' },
  { id: 'card', nameAr: 'بطاقة ائتمان', icon: CreditCard, description: 'فيزا، ماستركارد، مدى' },
  { id: 'bank', nameAr: 'تحويل بنكي', icon: Building, description: 'تحويل مباشر لحسابنا البنكي' },
]

export default function CheckoutPage() {
  const {
    cart,
    cartTotal,
    createOrder,
    formatPrice,
    user,
    isAuthenticated,
    isHydrated,
  } = useStore()

  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [completedOrder, setCompletedOrder] = useState<{ id: string } | null>(null)
  const [guestCheckout, setGuestCheckout] = useState(false)

  // Coupon state
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null)
  const [couponError, setCouponError] = useState('')

  const [formData, setFormData] = useState(() => ({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    country: 'سوريا',
    city: '',
    area: '',
    address: '',
    notes: '',
  }))
  const [formUserId, setFormUserId] = useState<string | null>(user?.id ?? null)

  // Adjust the form once when browser-stored user data becomes available.
  if ((user?.id ?? null) !== formUserId) {
    setFormUserId(user?.id ?? null)
    if (user) {
      setFormData((prev) => ({
        ...prev,
        firstName: user.firstName || prev.firstName,
        lastName: user.lastName || prev.lastName,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
      }))
    }
  }

  const discount = appliedCoupon
    ? Math.round((cartTotal * appliedCoupon.discountPercent) / 100)
    : 0
  const afterDiscount = cartTotal - discount
  const shippingCost = afterDiscount >= 200 ? 0 : 25
  const total = afterDiscount + shippingCost

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleApplyCoupon = () => {
    setCouponError('')
    const result = validateCoupon(couponInput, cartTotal)
    if (result.valid && result.coupon) {
      setAppliedCoupon(result.coupon)
      setCouponInput('')
    } else {
      setCouponError(result.errorAr || 'كود غير صحيح')
    }
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    setCouponError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedPayment = paymentMethods.find((p) => p.id === paymentMethod)

    const order = createOrder({
      customerInfo: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
      },
      address: {
        name: 'عنوان الشحن',
        street: formData.address,
        city: formData.city,
        area: formData.area,
        country: formData.country,
        phone: formData.phone,
      },
      paymentMethod: paymentMethod,
      paymentMethodAr: selectedPayment?.nameAr || 'الدفع عند الاستلام',
      notes: formData.notes,
      couponCode: appliedCoupon?.code,
      couponDiscountPercent: appliedCoupon?.discountPercent,
    })

    setCompletedOrder({ id: order.id })
    setIsSubmitting(false)
  }

  if (!isHydrated) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">جاري التحميل...</p>
        </main>
        <Footer />
      </div>
    )
  }

  if (cart.length === 0 && !completedOrder) {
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
              <EmptyDescription>أضف منتجات للسلة أولاً</EmptyDescription>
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

  if (completedOrder) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <div className="text-center max-w-md px-4">
            <div className="w-20 h-20 bg-olive/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-olive" />
            </div>
            <h1 className="text-2xl font-bold mb-4">تم إرسال طلبك بنجاح!</h1>
            <p className="text-muted-foreground mb-2">
              شكراً لك! سيتم التواصل معك قريباً لتأكيد الطلب.
            </p>
            <p className="mb-8">
              رقم الطلب:{' '}
              <span className="font-mono font-bold text-primary">#{completedOrder.id}</span>
            </p>
            <div className="flex flex-col gap-3">
              <Link href={`/track-order?order=${completedOrder.id}`}>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  تتبع طلبك
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="w-full">
                  العودة للرئيسية
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!isAuthenticated && !guestCheckout) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <h1 className="text-2xl font-bold mb-4">إتمام الطلب</h1>
              <p className="text-muted-foreground mb-8">
                سجل دخولك للحصول على تجربة أفضل وتتبع طلباتك بسهولة
              </p>
              <div className="space-y-4">
                <Link href="/login">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg">
                    تسجيل الدخول
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button variant="outline" className="w-full py-6 text-lg">
                    إنشاء حساب جديد
                  </Button>
                </Link>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-background px-4 text-sm text-muted-foreground">أو</span>
                  </div>
                </div>
                <Button variant="ghost" className="w-full" onClick={() => setGuestCheckout(true)}>
                  متابعة كضيف
                  <ChevronLeft className="mr-2 h-4 w-4" />
                </Button>
              </div>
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
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">إتمام الطلب</h1>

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
                        <Label htmlFor="firstName" className="mb-2 block">الاسم الأول *</Label>
                        <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required placeholder="أدخل اسمك الأول" />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="mb-2 block">اسم العائلة *</Label>
                        <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required placeholder="أدخل اسم العائلة" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email" className="mb-2 block">البريد الإلكتروني *</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="example@email.com" dir="ltr" className="text-left" />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="mb-2 block">رقم الهاتف *</Label>
                      <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required placeholder="+963 xxx xxx xxx" dir="ltr" className="text-left" />
                    </div>
                  </div>
                </div>

                {/* Shipping address */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-lg font-semibold mb-6">عنوان الشحن</h2>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="country" className="mb-2 block">الدولة *</Label>
                      <Input id="country" name="country" value={formData.country} onChange={handleChange} required placeholder="سوريا" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city" className="mb-2 block">المدينة *</Label>
                        <Input id="city" name="city" value={formData.city} onChange={handleChange} required placeholder="دمشق" />
                      </div>
                      <div>
                        <Label htmlFor="area" className="mb-2 block">المنطقة</Label>
                        <Input id="area" name="area" value={formData.area} onChange={handleChange} placeholder="اختياري" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address" className="mb-2 block">العنوان التفصيلي *</Label>
                      <Textarea id="address" name="address" value={formData.address} onChange={handleChange} required placeholder="الشارع، رقم البناء، الطابق..." rows={3} />
                    </div>
                    <div>
                      <Label htmlFor="notes" className="mb-2 block">ملاحظات إضافية</Label>
                      <Textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} placeholder="أي ملاحظات خاصة بالتوصيل..." rows={2} />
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
                          'flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all',
                          paymentMethod === method.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        )}
                      >
                        <RadioGroupItem value={method.id} id={method.id} />
                        <method.icon className="h-6 w-6 text-muted-foreground shrink-0" />
                        <div className="flex-1">
                          <p className="font-medium">{method.nameAr}</p>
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
                  <div className="space-y-4 mb-6 max-h-56 overflow-y-auto">
                    {cart.map((item) => {
                      const price = item.variant?.price ?? item.product.price
                      return (
                        <div key={`${item.product.id}-${item.variant?.id || 'default'}`} className="flex gap-3">
                          <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-secondary shrink-0">
                            <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="56px" />
                            <span className="absolute -top-1 -left-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                              {item.quantity}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm line-clamp-2">{item.product.name}</p>
                            {item.variant && <p className="text-xs text-muted-foreground">{item.variant.name}</p>}
                          </div>
                          <p className="font-medium text-sm">{formatPrice(price * item.quantity)}</p>
                        </div>
                      )
                    })}
                  </div>

                  {/* Coupon */}
                  <div className="mb-6">
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-xl">
                        <div className="flex items-center gap-2 text-green-700 text-sm">
                          <Tag className="h-4 w-4" />
                          <code className="font-mono font-bold">{appliedCoupon.code}</code>
                          <span>— خصم {appliedCoupon.discountPercent}%</span>
                        </div>
                        <button onClick={handleRemoveCoupon} className="text-green-700 hover:text-destructive" aria-label="إزالة الكوبون">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="flex gap-2">
                          <Input
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            placeholder="كود الخصم"
                            className="flex-1 font-mono uppercase"
                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleApplyCoupon())}
                          />
                          <Button type="button" variant="outline" size="sm" onClick={handleApplyCoupon}>
                            تطبيق
                          </Button>
                        </div>
                        {couponError && (
                          <p className="text-xs text-destructive mt-1">{couponError}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Totals */}
                  <div className="space-y-3 pt-4 border-t border-border mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">المجموع الفرعي</span>
                      <span>{formatPrice(cartTotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>الخصم ({appliedCoupon?.discountPercent}%)</span>
                        <span>- {formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">الشحن</span>
                      <span>{shippingCost === 0 ? <span className="text-olive">مجاني</span> : formatPrice(shippingCost)}</span>
                    </div>
                    <div className="flex justify-between font-semibold pt-3 border-t border-border">
                      <span>الإجمالي</span>
                      <span className="text-primary text-lg">{formatPrice(total)}</span>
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
