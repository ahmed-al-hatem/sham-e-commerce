'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Package, Heart, MapPin, Star, Settings, LogOut, Plus, ChevronLeft, ShoppingBag } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

export default function ProfilePage() {
  const router = useRouter()
  const { 
    user, 
    isAuthenticated, 
    logout, 
    wishlist, 
    orders, 
    formatPrice,
    updateUser,
    addAddress,
    isHydrated
  } = useStore()
  
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'settings'>('orders')
  const [isAddingAddress, setIsAddingAddress] = useState(false)
  const [newAddress, setNewAddress] = useState({
    name: '',
    street: '',
    city: '',
    country: 'سوريا',
    phone: '',
    isDefault: false,
  })

  // Redirect to login if not authenticated
  if (isHydrated && !isAuthenticated) {
    router.push('/login')
    return null
  }

  // Loading state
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

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleAddAddress = () => {
    if (!newAddress.name || !newAddress.street || !newAddress.city || !newAddress.phone) return
    
    addAddress(newAddress)
    setNewAddress({
      name: '',
      street: '',
      city: '',
      country: 'سوريا',
      phone: '',
      isDefault: false,
    })
    setIsAddingAddress(false)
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
                    <span className="text-3xl font-bold text-primary">
                      {user?.firstName?.charAt(0) || 'م'}
                    </span>
                  </div>
                  <h2 className="font-semibold">{user?.name || 'مستخدم'}</h2>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
                
                <div className="bg-primary/5 rounded-xl p-4 text-center mb-6">
                  <Star className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="font-semibold">{user?.loyaltyPoints || 0} نقطة ولاء</p>
                  <p className="text-xs text-muted-foreground">اكسب نقاط مع كل طلب</p>
                </div>

                <nav className="space-y-1">
                  <button 
                    onClick={() => setActiveTab('orders')}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-right",
                      activeTab === 'orders' 
                        ? "bg-primary/10 text-primary" 
                        : "hover:bg-secondary"
                    )}
                  >
                    <Package className="h-5 w-5" />
                    <span>طلباتي</span>
                    {orders.length > 0 && (
                      <Badge variant="secondary" className="mr-auto">
                        {orders.length}
                      </Badge>
                    )}
                  </button>
                  <Link 
                    href="/wishlist"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <Heart className="h-5 w-5 text-muted-foreground" />
                    <span>المفضلة</span>
                    {wishlist.length > 0 && (
                      <Badge variant="secondary" className="mr-auto">
                        {wishlist.length}
                      </Badge>
                    )}
                  </Link>
                  <button 
                    onClick={() => setActiveTab('addresses')}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-right",
                      activeTab === 'addresses' 
                        ? "bg-primary/10 text-primary" 
                        : "hover:bg-secondary"
                    )}
                  >
                    <MapPin className="h-5 w-5" />
                    <span>العناوين</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('settings')}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-right",
                      activeTab === 'settings' 
                        ? "bg-primary/10 text-primary" 
                        : "hover:bg-secondary"
                    )}
                  >
                    <Settings className="h-5 w-5" />
                    <span>الإعدادات</span>
                  </button>
                </nav>

                <Button 
                  variant="ghost" 
                  className="w-full mt-6 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={handleLogout}
                >
                  <LogOut className="ml-2 h-5 w-5" />
                  تسجيل الخروج
                </Button>
              </div>
            </aside>

            {/* Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Orders */}
              {activeTab === 'orders' && (
                <div className="bg-card border border-border rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">طلباتي</h2>
                    <Link href="/track-order">
                      <Button variant="outline" size="sm">
                        تتبع طلب
                        <ChevronLeft className="mr-1 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                  
                  {orders.length === 0 ? (
                    <Empty>
                      <EmptyHeader>
                        <EmptyMedia>
                          <ShoppingBag className="h-12 w-12" />
                        </EmptyMedia>
                        <EmptyTitle>لا توجد طلبات</EmptyTitle>
                        <EmptyDescription>لم تقم بأي طلبات بعد</EmptyDescription>
                      </EmptyHeader>
                      <EmptyContent>
                        <Link href="/categories">
                          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            تسوق الآن
                          </Button>
                        </Link>
                      </EmptyContent>
                    </Empty>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <Link 
                          key={order.id}
                          href={`/track-order?order=${order.id}`}
                          className="block"
                        >
                          <div className="flex items-center justify-between p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors">
                            <div>
                              <p className="font-medium font-mono">#{order.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {order.items.length} منتج - {new Date(order.date).toLocaleDateString('ar-SA')}
                              </p>
                            </div>
                            <div className="text-center">
                              <p className="font-semibold text-primary">{formatPrice(order.total)}</p>
                            </div>
                            <Badge 
                              className={cn(
                                order.status === 'delivered' && 'bg-olive text-background',
                                order.status === 'shipped' && 'bg-primary text-primary-foreground',
                                order.status === 'processing' && 'bg-amber-500 text-white',
                                order.status === 'pending' && 'bg-secondary text-foreground border border-border'
                              )}
                            >
                              {order.statusAr}
                            </Badge>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Addresses */}
              {activeTab === 'addresses' && (
                <div className="bg-card border border-border rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">العناوين المحفوظة</h2>
                    <Dialog open={isAddingAddress} onOpenChange={setIsAddingAddress}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Plus className="ml-1 h-4 w-4" />
                          إضافة عنوان
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>إضافة عنوان جديد</DialogTitle>
                          <DialogDescription>
                            أضف عنوان شحن جديد لحسابك
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 mt-4">
                          <div>
                            <Label htmlFor="addr-name" className="mb-2 block">اسم العنوان</Label>
                            <Input 
                              id="addr-name"
                              value={newAddress.name}
                              onChange={(e) => setNewAddress(p => ({ ...p, name: e.target.value }))}
                              placeholder="مثال: المنزل، العمل"
                            />
                          </div>
                          <div>
                            <Label htmlFor="addr-street" className="mb-2 block">العنوان</Label>
                            <Input 
                              id="addr-street"
                              value={newAddress.street}
                              onChange={(e) => setNewAddress(p => ({ ...p, street: e.target.value }))}
                              placeholder="الشارع، رقم البناء"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="addr-city" className="mb-2 block">المدينة</Label>
                              <Input 
                                id="addr-city"
                                value={newAddress.city}
                                onChange={(e) => setNewAddress(p => ({ ...p, city: e.target.value }))}
                                placeholder="دمشق"
                              />
                            </div>
                            <div>
                              <Label htmlFor="addr-country" className="mb-2 block">الدولة</Label>
                              <Input 
                                id="addr-country"
                                value={newAddress.country}
                                onChange={(e) => setNewAddress(p => ({ ...p, country: e.target.value }))}
                                placeholder="سوريا"
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="addr-phone" className="mb-2 block">رقم الهاتف</Label>
                            <Input 
                              id="addr-phone"
                              value={newAddress.phone}
                              onChange={(e) => setNewAddress(p => ({ ...p, phone: e.target.value }))}
                              placeholder="+963 xxx xxx xxx"
                              dir="ltr"
                              className="text-left"
                            />
                          </div>
                          <Button 
                            onClick={handleAddAddress}
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                          >
                            حفظ العنوان
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  
                  {(!user?.addresses || user.addresses.length === 0) ? (
                    <div className="text-center py-8">
                      <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">لا توجد عناوين محفوظة</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {user.addresses.map((address) => (
                        <div key={address.id} className="bg-secondary rounded-xl p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium mb-1">{address.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {address.street}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {address.city}، {address.country}
                              </p>
                              <p className="text-sm text-muted-foreground" dir="ltr">
                                {address.phone}
                              </p>
                            </div>
                            {address.isDefault && (
                              <Badge variant="outline">افتراضي</Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Settings */}
              {activeTab === 'settings' && (
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-lg font-semibold mb-6">إعدادات الحساب</h2>
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="set-first" className="mb-2 block">الاسم الأول</Label>
                        <Input 
                          id="set-first"
                          defaultValue={user?.firstName}
                          onChange={(e) => updateUser({ firstName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="set-last" className="mb-2 block">اسم العائلة</Label>
                        <Input 
                          id="set-last"
                          defaultValue={user?.lastName}
                          onChange={(e) => updateUser({ lastName: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="set-email" className="mb-2 block">البريد الإلكتروني</Label>
                      <Input 
                        id="set-email"
                        type="email"
                        defaultValue={user?.email}
                        dir="ltr"
                        className="text-left"
                        disabled
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        لتغيير البريد الإلكتروني، تواصل مع الدعم
                      </p>
                    </div>
                    <div>
                      <Label htmlFor="set-phone" className="mb-2 block">رقم الهاتف</Label>
                      <Input 
                        id="set-phone"
                        type="tel"
                        defaultValue={user?.phone}
                        onChange={(e) => updateUser({ phone: e.target.value })}
                        dir="ltr"
                        className="text-left"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
