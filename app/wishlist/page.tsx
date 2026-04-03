'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { StoreProvider, useStore } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import { Empty } from '@/components/ui/empty'

function WishlistContent() {
  const { wishlist } = useStore()

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <Empty
            icon={<Heart className="h-12 w-12" />}
            title="قائمة المفضلة فارغة"
            description="لم تقم بإضافة أي منتجات للمفضلة بعد"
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
              المفضلة
            </h1>
            <span className="text-muted-foreground">
              {wishlist.length} منتج
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default function WishlistPage() {
  return (
    <StoreProvider>
      <WishlistContent />
    </StoreProvider>
  )
}
