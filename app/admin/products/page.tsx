'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search, Plus, Star, Tag } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { products, categories } from '@/lib/data'
import { useStore } from '@/lib/store-context'

export default function AdminProductsPage() {
  const { formatPrice } = useStore()
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const filtered = products.filter((p) => {
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.nameEn ?? '').toLowerCase().includes(search.toLowerCase())
    const matchCategory = categoryFilter === 'all' || p.categorySlug === categoryFilter
    return matchSearch && matchCategory
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">إدارة المنتجات</h1>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" size="sm">
          <Plus className="ml-2 h-4 w-4" />
          منتج جديد
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث عن منتج..."
            className="pr-10"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <Tag className="h-4 w-4 ml-2" />
            <SelectValue placeholder="القسم" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع الأقسام</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="text-sm text-muted-foreground mb-4">{filtered.length} منتج</p>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-card border border-border rounded-2xl overflow-hidden group"
          >
            <div className="relative aspect-square bg-secondary">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Link href={`/products/${product.id}`} target="_blank">
                  <Button size="sm" variant="secondary">
                    عرض
                  </Button>
                </Link>
              </div>
              <div className="absolute top-2 right-2 flex flex-col gap-1">
                {product.isNew && (
                  <Badge className="bg-primary text-primary-foreground text-xs">جديد</Badge>
                )}
                {product.isBestSeller && (
                  <Badge variant="secondary" className="text-xs">الأكثر مبيعاً</Badge>
                )}
                {!product.inStock && (
                  <Badge className="bg-destructive text-destructive-foreground text-xs">نفد</Badge>
                )}
              </div>
            </div>
            <div className="p-4">
              <p className="font-medium text-sm line-clamp-2 mb-1">{product.name}</p>
              <p className="text-xs text-muted-foreground mb-2">{product.category}</p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-primary">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through mr-2">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-primary text-primary" />
                  {product.rating}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
