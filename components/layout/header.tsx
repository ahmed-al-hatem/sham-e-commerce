'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Search, ShoppingBag, Heart, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import { useStore } from '@/lib/store-context'
import { categories } from '@/lib/data'

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { cartCount, wishlist } = useStore()

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 text-center text-sm">
        <p>شحن مجاني للطلبات فوق 200 ر.س | منتجات طبيعية 100%</p>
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
                <nav className="flex-1 p-4">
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
                  <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      <User className="ml-2 h-4 w-4" />
                      تسجيل الدخول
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
            <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium">
              من نحن
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
              تواصل معنا
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 lg:gap-4">
            {/* Search */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
                  <Input 
                    type="search" 
                    placeholder="ابحث عن منتج..." 
                    className="w-48 lg:w-64"
                    autoFocus
                  />
                  <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              ) : (
                <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)} aria-label="بحث">
                  <Search className="h-5 w-5" />
                </Button>
              )}
            </div>

            {/* Wishlist */}
            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative" aria-label="المفضلة">
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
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
                {cartCount > 0 && (
                  <span className="absolute -top-1 -left-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>

            {/* User */}
            <Link href="/profile" className="hidden lg:block">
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
