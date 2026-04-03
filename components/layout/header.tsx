'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu, Search, ShoppingBag, Heart, User, ChevronDown, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useStore } from '@/lib/store-context'
import { categories } from '@/lib/data'
import { CurrencyCode } from '@/lib/currency'
import { cn } from '@/lib/utils'

export function Header() {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { 
    cartCount, 
    wishlist, 
    currency, 
    setCurrency, 
    availableCurrencies,
    user,
    isHydrated 
  } = useStore()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  const currencyOptions = Object.values(availableCurrencies)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      {/* Top bar with currency selector */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <p className="text-sm hidden sm:block">شحن مجاني للطلبات فوق 200 ر.س | منتجات طبيعية 100%</p>
          <p className="text-sm sm:hidden">منتجات طبيعية 100%</p>
          
          {/* Currency Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 text-sm hover:opacity-80 transition-opacity">
                <Globe className="h-4 w-4" />
                <span>{isHydrated ? availableCurrencies[currency].nameAr : 'ريال سعودي'}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
              {currencyOptions.map((curr) => (
                <DropdownMenuItem
                  key={curr.code}
                  onClick={() => setCurrency(curr.code as CurrencyCode)}
                  className={cn(
                    "flex items-center justify-between cursor-pointer",
                    currency === curr.code && "bg-primary/10 text-primary"
                  )}
                >
                  <span>{curr.nameAr}</span>
                  <span className="text-muted-foreground text-xs">{curr.symbol}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="القائمة">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 p-0">
              <SheetTitle className="sr-only">القائمة الرئيسية</SheetTitle>
              <SheetDescription className="sr-only">تصفح أقسام المتجر</SheetDescription>
              <div className="flex flex-col h-full">
                <div className="p-6 border-b border-border">
                  <Link href="/" className="text-2xl font-bold text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                    شام
                  </Link>
                </div>
                
                {/* Mobile Search */}
                <div className="p-4 border-b border-border">
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <Input 
                        type="search"
                        placeholder="ابحث عن منتج..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pr-4 pl-10"
                      />
                      <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2">
                        <Search className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </div>
                  </form>
                </div>

                {/* Mobile Currency Selector */}
                <div className="p-4 border-b border-border">
                  <p className="text-sm text-muted-foreground mb-2">العملة</p>
                  <div className="grid grid-cols-2 gap-2">
                    {currencyOptions.map((curr) => (
                      <button
                        key={curr.code}
                        onClick={() => setCurrency(curr.code as CurrencyCode)}
                        className={cn(
                          "py-2 px-3 rounded-lg text-sm border transition-colors",
                          currency === curr.code 
                            ? "bg-primary text-primary-foreground border-primary" 
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        {curr.nameAr}
                      </button>
                    ))}
                  </div>
                </div>
                
                <nav className="flex-1 p-4 overflow-y-auto">
                  <ul className="space-y-1">
                    <li>
                      <Link 
                        href="/" 
                        className="block py-3 px-4 rounded-lg hover:bg-secondary transition-colors font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        الرئيسية
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/categories" 
                        className="block py-3 px-4 rounded-lg hover:bg-secondary transition-colors font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        جميع الأقسام
                      </Link>
                    </li>
                    {categories.map(category => (
                      <li key={category.id}>
                        <Link 
                          href={`/categories/${category.slug}`}
                          className="block py-3 px-4 rounded-lg hover:bg-secondary transition-colors text-muted-foreground"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                    <li className="pt-4 border-t border-border mt-4">
                      <Link 
                        href="/track-order" 
                        className="block py-3 px-4 rounded-lg hover:bg-secondary transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        تتبع طلبك
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/about" 
                        className="block py-3 px-4 rounded-lg hover:bg-secondary transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        من نحن
                      </Link>
                    </li>
                    <li>
                      <Link 
                        href="/contact" 
                        className="block py-3 px-4 rounded-lg hover:bg-secondary transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        تواصل معنا
                      </Link>
                    </li>
                  </ul>
                </nav>
                <div className="p-4 border-t border-border">
                  <Link href={user ? "/profile" : "/login"} onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      <User className="ml-2 h-4 w-4" />
                      {user ? 'حسابي' : 'تسجيل الدخول'}
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="text-2xl lg:text-3xl font-bold text-primary hover:text-primary/80 transition-colors">
            شام
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              الرئيسية
            </Link>
            <div className="relative group">
              <Link href="/categories" className="text-foreground hover:text-primary transition-colors font-medium py-4">
                الأقسام
              </Link>
              <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-card border border-border rounded-xl shadow-lg p-4 min-w-64">
                  <ul className="space-y-1">
                    {categories.map(category => (
                      <li key={category.id}>
                        <Link 
                          href={`/categories/${category.slug}`}
                          className="block py-2 px-3 rounded-lg hover:bg-secondary transition-colors text-sm"
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <Link href="/track-order" className="text-foreground hover:text-primary transition-colors font-medium">
              تتبع طلبك
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium">
              من نحن
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 lg:gap-3">
            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden lg:flex items-center relative">
              <Input 
                type="search"
                placeholder="ابحث..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-44 pr-4 pl-9"
              />
              <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2">
                <Search className="h-4 w-4 text-muted-foreground" />
              </button>
            </form>

            {/* Mobile Search Link */}
            <Link href="/search" className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="بحث">
                <Search className="h-5 w-5" />
              </Button>
            </Link>

            {/* Wishlist */}
            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative" aria-label="المفضلة">
                <Heart className="h-5 w-5" />
                {isHydrated && wishlist.length > 0 && (
                  <span className="absolute -top-1 -left-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Button>
            </Link>

            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative" aria-label="سلة التسوق">
                <ShoppingBag className="h-5 w-5" />
                {isHydrated && cartCount > 0 && (
                  <span className="absolute -top-1 -left-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>

            {/* User */}
            <Link href={user ? "/profile" : "/login"} className="hidden lg:block">
              <Button variant="ghost" size="icon" aria-label="حسابي">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
