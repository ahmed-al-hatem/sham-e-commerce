'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ProductCard } from '@/components/product/product-card'
import { products } from '@/lib/data'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function ProductsSection() {
  const bestSellers = products.filter(p => p.isBestSeller)
  const newArrivals = products.filter(p => p.isNew)
  const onSale = products.filter(p => p.originalPrice)

  return (
    <section className="py-16 lg:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
            منتجاتنا المميزة
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            اكتشفي أفضل منتجاتنا الطبيعية المختارة بعناية لتلبية احتياجاتك
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="bestsellers" className="w-full">
          <TabsList className="w-full max-w-md mx-auto mb-8 bg-background border border-border rounded-xl p-1 h-auto">
            <TabsTrigger 
              value="bestsellers"
              className="flex-1 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              الأكثر مبيعاً
            </TabsTrigger>
            <TabsTrigger 
              value="new"
              className="flex-1 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              جديدنا
            </TabsTrigger>
            <TabsTrigger 
              value="sale"
              className="flex-1 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              عروض
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bestsellers" className="mt-0">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {bestSellers.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="new" className="mt-0">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {newArrivals.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sale" className="mt-0">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {onSale.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* View all link */}
        <div className="mt-10 text-center">
          <Link 
            href="/categories"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            عرض جميع المنتجات
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
