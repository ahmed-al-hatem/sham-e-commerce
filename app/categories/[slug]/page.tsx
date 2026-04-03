'use client'

import { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Filter, SlidersHorizontal, ChevronDown } from 'lucide-react'
import { StoreProvider } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { categories, products } from '@/lib/data'

function CategoryContent() {
  const params = useParams()
  const slug = params.slug as string
  
  const category = categories.find(c => c.slug === slug)
  const categoryProducts = products.filter(p => p.categorySlug === slug)
  
  const [priceRange, setPriceRange] = useState([0, 200])
  const [sortBy, setSortBy] = useState('popular')
  const [filters, setFilters] = useState({
    inStock: false,
    onSale: false,
    newArrivals: false
  })

  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts]
    
    // Apply filters
    if (filters.inStock) {
      result = result.filter(p => p.inStock)
    }
    if (filters.onSale) {
      result = result.filter(p => p.originalPrice)
    }
    if (filters.newArrivals) {
      result = result.filter(p => p.isNew)
    }
    
    // Price filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    
    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount)
    }
    
    return result
  }, [categoryProducts, filters, priceRange, sortBy])

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-4">السعر</h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={200}
          step={10}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{priceRange[0]} ر.س</span>
          <span>{priceRange[1]} ر.س</span>
        </div>
      </div>

      {/* Quick filters */}
      <div>
        <h3 className="font-semibold mb-4">فلترة سريعة</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Checkbox 
              id="inStock"
              checked={filters.inStock}
              onCheckedChange={(checked) => setFilters(f => ({ ...f, inStock: !!checked }))}
            />
            <Label htmlFor="inStock" className="cursor-pointer">متوفر فقط</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox 
              id="onSale"
              checked={filters.onSale}
              onCheckedChange={(checked) => setFilters(f => ({ ...f, onSale: !!checked }))}
            />
            <Label htmlFor="onSale" className="cursor-pointer">عروض وتخفيضات</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox 
              id="newArrivals"
              checked={filters.newArrivals}
              onCheckedChange={(checked) => setFilters(f => ({ ...f, newArrivals: !!checked }))}
            />
            <Label htmlFor="newArrivals" className="cursor-pointer">وصل حديثاً</Label>
          </div>
        </div>
      </div>
    </div>
  )

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">القسم غير موجود</h1>
            <Link href="/categories">
              <Button>العودة للأقسام</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-secondary py-4">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                الرئيسية
              </Link>
              <ChevronDown className="h-4 w-4 text-muted-foreground rotate-90" />
              <Link href="/categories" className="text-muted-foreground hover:text-foreground transition-colors">
                الأقسام
              </Link>
              <ChevronDown className="h-4 w-4 text-muted-foreground rotate-90" />
              <span className="text-foreground font-medium">{category.name}</span>
            </nav>
          </div>
        </div>

        {/* Header */}
        <section className="py-8 lg:py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
              {category.name}
            </h1>
            <p className="text-muted-foreground">{category.description}</p>
          </div>
        </section>

        {/* Products */}
        <section className="pb-16">
          <div className="container mx-auto px-4">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
              <p className="text-muted-foreground text-sm">
                {filteredProducts.length} منتج
              </p>
              
              <div className="flex items-center gap-3">
                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="ترتيب حسب" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">الأكثر شعبية</SelectItem>
                    <SelectItem value="newest">الأحدث</SelectItem>
                    <SelectItem value="price-low">السعر: من الأقل</SelectItem>
                    <SelectItem value="price-high">السعر: من الأعلى</SelectItem>
                    <SelectItem value="rating">التقييم</SelectItem>
                  </SelectContent>
                </Select>

                {/* Mobile filter */}
                <Sheet>
                  <SheetTrigger asChild className="lg:hidden">
                    <Button variant="outline" size="icon">
                      <SlidersHorizontal className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-80">
                    <SheetTitle>الفلاتر</SheetTitle>
                    <SheetDescription className="sr-only">تصفية المنتجات</SheetDescription>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            <div className="lg:grid lg:grid-cols-4 lg:gap-8">
              {/* Desktop filters */}
              <aside className="hidden lg:block">
                <div className="sticky top-24 bg-card border border-border rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Filter className="h-5 w-5 text-primary" />
                    <h2 className="font-semibold">الفلاتر</h2>
                  </div>
                  <FilterContent />
                </div>
              </aside>

              {/* Products grid */}
              <div className="lg:col-span-3">
                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-muted-foreground">لا توجد منتجات مطابقة للفلاتر المحددة</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default function CategoryPage() {
  return (
    <StoreProvider>
      <CategoryContent />
    </StoreProvider>
  )
}
