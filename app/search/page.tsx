'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { searchProducts } from '@/lib/data'
import { categories } from '@/lib/data'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialQuery = searchParams.get('q') || ''

  const [query, setQuery] = useState(initialQuery)
  const [inputValue, setInputValue] = useState(initialQuery)
  const [sortBy, setSortBy] = useState('popular')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [onlyInStock, setOnlyInStock] = useState(false)
  const [onlyOnSale, setOnlyOnSale] = useState(false)

  // Update query when URL param changes (e.g., header search)
  useEffect(() => {
    const q = searchParams.get('q') || ''
    setQuery(q)
    setInputValue(q)
  }, [searchParams])

  const rawResults = useMemo(() => searchProducts(query), [query])

  const filteredResults = useMemo(() => {
    let result = [...rawResults]

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.categorySlug))
    }
    if (onlyInStock) {
      result = result.filter((p) => p.inStock)
    }
    if (onlyOnSale) {
      result = result.filter((p) => !!p.originalPrice)
    }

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
  }, [rawResults, selectedCategories, onlyInStock, onlyOnSale, sortBy])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = inputValue.trim()
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`)
    }
  }

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setOnlyInStock(false)
    setOnlyOnSale(false)
  }

  const hasActiveFilters =
    selectedCategories.length > 0 || onlyInStock || onlyOnSale

  const FiltersPanel = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">الأقسام</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${cat.slug}`}
                checked={selectedCategories.includes(cat.slug)}
                onCheckedChange={() => toggleCategory(cat.slug)}
              />
              <Label htmlFor={`cat-${cat.slug}`} className="cursor-pointer text-sm">
                {cat.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">خيارات إضافية</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Checkbox
              id="in-stock"
              checked={onlyInStock}
              onCheckedChange={(v) => setOnlyInStock(!!v)}
            />
            <Label htmlFor="in-stock" className="cursor-pointer text-sm">
              متوفر فقط
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="on-sale"
              checked={onlyOnSale}
              onCheckedChange={(v) => setOnlyOnSale(!!v)}
            />
            <Label htmlFor="on-sale" className="cursor-pointer text-sm">
              عروض وتخفيضات
            </Label>
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-destructive hover:text-destructive">
          <X className="ml-1 h-4 w-4" />
          مسح الفلاتر
        </Button>
      )}
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          {/* Search bar */}
          <form onSubmit={handleSearch} className="relative max-w-2xl mb-8">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="ابحث عن منتج، مكون، أو فائدة..."
              className="pr-12 pl-24 h-14 text-base rounded-2xl border-border"
            />
            <Button
              type="submit"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 text-primary-foreground"
              size="sm"
            >
              بحث
            </Button>
          </form>

          {/* Query label + active filter badges */}
          {query && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-muted-foreground text-sm">
                نتائج البحث عن:
              </span>
              <Badge variant="secondary" className="text-sm">
                {query}
                <button
                  onClick={() => { setQuery(''); setInputValue(''); router.push('/search') }}
                  className="mr-2 hover:text-destructive"
                  aria-label="مسح البحث"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
              {hasActiveFilters && (
                <span className="text-xs text-muted-foreground">مع فلاتر نشطة</span>
              )}
            </div>
          )}

          {!query ? (
            /* Empty state — no query */
            <div className="text-center py-20">
              <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h1 className="text-2xl font-bold mb-2">ابحث في متجر شام</h1>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                ابحث عن المنتجات الطبيعية التي تحتاجها — زيوت، أعشاب، عناية بالبشرة والشعر
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {['زيت الأرغان', 'فيتامين سي', 'الحبة السوداء', 'كولاجين', 'طين مغربي'].map((term) => (
                  <button
                    key={term}
                    onClick={() => { setInputValue(term); setQuery(term); router.push(`/search?q=${encodeURIComponent(term)}`) }}
                    className="px-4 py-2 bg-secondary rounded-full text-sm hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="lg:grid lg:grid-cols-4 lg:gap-8">
              {/* Desktop filters sidebar */}
              <aside className="hidden lg:block">
                <div className="sticky top-24 bg-card border border-border rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-semibold">الفلاتر</h2>
                    {hasActiveFilters && (
                      <button onClick={clearFilters} className="text-xs text-destructive hover:underline">
                        مسح الكل
                      </button>
                    )}
                  </div>
                  <FiltersPanel />
                </div>
              </aside>

              {/* Results */}
              <div className="lg:col-span-3">
                {/* Toolbar */}
                <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
                  <p className="text-sm text-muted-foreground">
                    {filteredResults.length > 0
                      ? `${filteredResults.length} نتيجة`
                      : 'لا توجد نتائج'}
                  </p>
                  <div className="flex items-center gap-2">
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="ترتيب" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="popular">الأكثر شعبية</SelectItem>
                        <SelectItem value="newest">الأحدث</SelectItem>
                        <SelectItem value="price-low">السعر: من الأقل</SelectItem>
                        <SelectItem value="price-high">السعر: من الأعلى</SelectItem>
                        <SelectItem value="rating">التقييم</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Mobile filters */}
                    <Sheet>
                      <SheetTrigger asChild className="lg:hidden">
                        <Button variant="outline" size="icon">
                          <SlidersHorizontal className="h-4 w-4" />
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="right" className="w-80">
                        <SheetTitle>الفلاتر</SheetTitle>
                        <SheetDescription className="sr-only">تصفية نتائج البحث</SheetDescription>
                        <div className="mt-6">
                          <FiltersPanel />
                        </div>
                      </SheetContent>
                    </Sheet>
                  </div>
                </div>

                {filteredResults.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                    {filteredResults.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h2 className="text-xl font-semibold mb-2">لا توجد نتائج</h2>
                    <p className="text-muted-foreground mb-6">
                      لم نجد منتجات تطابق &quot;{query}&quot;. جرب كلمة بحث مختلفة.
                    </p>
                    <Link href="/categories">
                      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        تصفح جميع المنتجات
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
