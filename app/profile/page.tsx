'use client'

import { useState } from 'react'
import Link from 'next/link'
import { User, Package, Heart, MapPin, Star, LogIn, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { StoreProvider, useStore } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

// Mock data for demo
const mockOrders = [
  {
    id: 'SH123456',
    date: '2024-01-15',
    total: 245,
    status: 'delivered',
    statusAr: 'تم التوصيل',
    items: 3
  },
  {
    id: 'SH123457',
    date: '2024-01-20',
    total: 180,
    status: 'shipped',
    statusAr: 'قيد الشحن',
    items: 2
  }
]

function ProfileContent() {
  const { wishlist } = useStore()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [showPassword, setShowPassword] = useState(false)

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-2xl font-bold mb-2">
                  {authMode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
                </h1>
                <p className="text-muted-foreground">
                  {authMode === 'login' 
                    ? 'أدخل بياناتك للوصول لحسابك' 
                    : 'أنشئ حسابك للاستمتاع بتجربة تسوق أفضل'
                  }
                </p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <Tabs value={authMode} onValueChange={(v) => setAuthMode(v as 'login' | 'register')}>
                  <TabsList className="w-full bg-secondary mb-6 p-1 rounded-xl">
                    <TabsTrigger 
                      value="login" 
                      className="flex-1 data-[state=active]:bg-background rounded-lg"
                    >
                      تسجيل الدخول
                    </TabsTrigger>
                    <TabsTrigger 
                      value="register"
                      className="flex-1 data-[state=active]:bg-background rounded-lg"
                    >
                      حساب جديد
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="login" className="space-y-4">
                    <div>
                      <Label htmlFor="login-email" className="mb-2 block">البريد الإلكتروني</Label>
                      <div className="relative">
                        <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                          id="login-email" 
                          type="email" 
                          placeholder="example@email.com"
                          className="pr-10"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="login-password" className="mb-2 block">كلمة المرور</Label>
                      <div className="relative">
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                          id="login-password" 
                          type={showPassword ? 'text' : 'password'}
                          placeholder="أدخل كلمة المرور"
                          className="pr-10 pl-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <Link href="#" className="text-sm text-primary hover:text-primary/80">
                        نسيت كلمة المرور؟
                      </Link>
                    </div>
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6"
                      onClick={() => setIsLoggedIn(true)}
                    >
                      <LogIn className="ml-2 h-5 w-5" />
                      تسجيل الدخول
                    </Button>
                  </TabsContent>

                  <TabsContent value="register" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="reg-first" className="mb-2 block">الاسم الأول</Label>
                        <Input id="reg-first" placeholder="الاسم" />
                      </div>
                      <div>
                        <Label htmlFor="reg-last" className="mb-2 block">اسم العائلة</Label>
                        <Input id="reg-last" placeholder="العائلة" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="reg-email" className="mb-2 block">البريد الإلكتروني</Label>
                      <Input id="reg-email" type="email" placeholder="example@email.com" />
                    </div>
                    <div>
                      <Label htmlFor="reg-phone" className="mb-2 block">رقم الهاتف</Label>
                      <Input id="reg-phone" type="tel" placeholder="+963 xxx xxx xxx" dir="ltr" className="text-left" />
                    </div>
                    <div>
                      <Label htmlFor="reg-password" className="mb-2 block">كلمة المرور</Label>
                      <Input id="reg-password" type="password" placeholder="أدخل كلمة مرور قوية" />
                    </div>
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6"
                      onClick={() => setIsLoggedIn(true)}
                    >
                      إنشاء الحساب
                    </Button>
                  </TabsContent>
                </Tabs>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-card px-4 text-sm text-muted-foreground">أو</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full py-6">
                  <svg className="ml-2 h-5 w-5" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  المتابعة مع Google
                </Button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Sidebar */}
            <aside className="mb-8 lg:mb-0">
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-primary">س</span>
                  </div>
                  <h2 className="font-semibold">سارة أحمد</h2>
                  <p className="text-sm text-muted-foreground">sara@example.com</p>
                </div>
                
                <div className="bg-primary/5 rounded-xl p-4 text-center mb-6">
                  <Star className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="font-semibold">250 نقطة ولاء</p>
                  <p className="text-xs text-muted-foreground">اكسب نقاط مع كل طلب</p>
                </div>

                <nav className="space-y-1">
                  <Link 
                    href="#orders"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <Package className="h-5 w-5 text-muted-foreground" />
                    <span>طلباتي</span>
                  </Link>
                  <Link 
                    href="/wishlist"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <Heart className="h-5 w-5 text-muted-foreground" />
                    <span>المفضلة ({wishlist.length})</span>
                  </Link>
                  <Link 
                    href="#addresses"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <span>العناوين</span>
                  </Link>
                </nav>

                <Button 
                  variant="ghost" 
                  className="w-full mt-6 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => setIsLoggedIn(false)}
                >
                  تسجيل الخروج
                </Button>
              </div>
            </aside>

            {/* Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Orders */}
              <div id="orders" className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-lg font-semibold mb-6">طلباتي</h2>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div 
                      key={order.id}
                      className="flex items-center justify-between p-4 bg-secondary rounded-xl"
                    >
                      <div>
                        <p className="font-medium">#{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.items} منتجات</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                        <p className="font-semibold text-primary">{order.total} ر.س</p>
                      </div>
                      <Badge 
                        className={cn(
                          order.status === 'delivered' && 'bg-olive text-background',
                          order.status === 'shipped' && 'bg-primary text-primary-foreground'
                        )}
                      >
                        {order.statusAr}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Addresses */}
              <div id="addresses" className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">العناوين المحفوظة</h2>
                  <Button variant="outline" size="sm">
                    إضافة عنوان
                  </Button>
                </div>
                <div className="bg-secondary rounded-xl p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium mb-1">المنزل</p>
                      <p className="text-sm text-muted-foreground">
                        دمشق، المزة، شارع الحمراء، بناء رقم 15
                      </p>
                      <p className="text-sm text-muted-foreground" dir="ltr">+963 999 123 456</p>
                    </div>
                    <Badge variant="outline">افتراضي</Badge>
                  </div>
                </div>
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

export default function ProfilePage() {
  return (
    <StoreProvider>
      <ProfileContent />
    </StoreProvider>
  )
}
