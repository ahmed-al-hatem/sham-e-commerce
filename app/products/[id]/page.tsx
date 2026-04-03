'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, Star, Heart, Minus, Plus, Truck, RefreshCcw, Shield, Check, ShoppingBag, Zap } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { toast } from 'sonner'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ProductCard } from '@/components/product/product-card'
import { ProductGallery } from '@/components/product/product-gallery'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { products, reviews } from '@/lib/data'
import { cn } from '@/lib/utils'

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string
  const product = products.find(p => p.id === productId)
  
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, formatPrice } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0])
  
  const inWishlist = product ? isInWishlist(product.id) : false
  const relatedProducts = products.filter(p => p.categorySlug === product?.categorySlug && p.id !== product?.id).slice(0, 4)
  
  const currentPrice = selectedVariant?.price ?? product?.price ?? 0
  const discount = product?.originalPrice 
    ? Math.round((1 - (product?.price ?? 0) / product.originalPrice) * 100) 
    : 0

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">المنتج غير موجود</h1>
            <Link href="/categories">
              <Button>تصفح المنتجات</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant)
    toast.success('تمت الإضافة للسلة', {
      description: `${product.name}${selectedVariant ? ` — ${selectedVariant.name}` : ''} × ${quantity}`,
      action: { label: 'عرض السلة', onClick: () => router.push('/cart') },
    })
  }

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant)
    router.push('/checkout')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-secondary py-4">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm flex-wrap">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                الرئيسية
              </Link>
              <ChevronDown className="h-4 w-4 text-muted-foreground rotate-90" />
              <Link href="/categories" className="text-muted-foreground hover:text-foreground transition-colors">
                الأقسام
              </Link>
              <ChevronDown className="h-4 w-4 text-muted-foreground rotate-90" />
              <Link href={`/categories/${product.categorySlug}`} className="text-muted-foreground hover:text-foreground transition-colors">
                {product.category}
              </Link>
              <ChevronDown className="h-4 w-4 text-muted-foreground rotate-90" />
              <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product details */}
        <section className="py-8 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Images Gallery */}
              <div className="relative lg:sticky lg:top-24">
                <ProductGallery images={product.images} productName={product.name} />
                {/* Badges */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                  {product.isNew && (
                    <Badge className="bg-olive text-background">جديد</Badge>
                  )}
                  {discount > 0 && (
                    <Badge className="bg-destructive text-destructive-foreground">
                      {discount}%-
                    </Badge>
                  )}
                </div>
              </div>

              {/* Info */}
              <div>
                <div className="mb-4">
                  <Link 
                    href={`/categories/${product.categorySlug}`}
                    className="text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    {product.category}
                  </Link>
                </div>

                <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className={cn(
                          "h-5 w-5",
                          i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-muted'
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviewCount} تقييم)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-4 mb-6 flex-wrap">
                  <span className="text-3xl font-bold text-foreground">{formatPrice(currentPrice)}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Variants */}
                {product.variants && product.variants.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">الحجم</h3>
                    <div className="flex flex-wrap gap-3">
                      {product.variants.map((variant) => (
                        <button
                          key={variant.id}
                          onClick={() => setSelectedVariant(variant)}
                          disabled={!variant.inStock}
                          className={cn(
                            "px-4 py-2 rounded-lg border-2 transition-all",
                            selectedVariant?.id === variant.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50",
                            !variant.inStock && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          <span className="font-medium">{variant.name}</span>
                          <span className="text-sm text-muted-foreground mr-2">
                            {formatPrice(variant.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">الكمية</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        className="p-3 hover:bg-secondary transition-colors"
                        aria-label="تقليل الكمية"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-12 text-center font-medium">{quantity}</span>
                      <button
                        onClick={() => setQuantity(q => q + 1)}
                        className="p-3 hover:bg-secondary transition-colors"
                        aria-label="زيادة الكمية"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    {product.inStock ? (
                      <span className="flex items-center gap-1 text-sm text-olive">
                        <Check className="h-4 w-4" />
                        متوفر في المخزون
                      </span>
                    ) : (
                      <span className="text-sm text-destructive">غير متوفر</span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3 mb-8">
                  {/* Primary CTA Row */}
                  <div className="flex gap-3">
                    <Button 
                      size="lg" 
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg rounded-xl"
                      onClick={handleAddToCart}
                      disabled={!product.inStock}
                    >
                      <ShoppingBag className="ml-2 h-5 w-5" />
                      أضف للسلة
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="py-6 rounded-xl"
                      onClick={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product)}
                      aria-label={inWishlist ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                    >
                      <Heart className={cn("h-5 w-5", inWishlist && "fill-primary text-primary")} />
                    </Button>
                  </div>
                  
                  {/* Buy Now Button */}
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="w-full py-6 text-lg rounded-xl border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={handleBuyNow}
                    disabled={!product.inStock}
                  >
                    <Zap className="ml-2 h-5 w-5" />
                    اشترِ الآن
                  </Button>
                </div>

                {/* Trust badges */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-secondary rounded-xl">
                  <div className="text-center">
                    <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs text-muted-foreground">شحن سريع</p>
                  </div>
                  <div className="text-center">
                    <RefreshCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs text-muted-foreground">استرجاع سهل</p>
                  </div>
                  <div className="text-center">
                    <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs text-muted-foreground">دفع آمن</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="py-8 lg:py-12 bg-secondary/50">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="w-full max-w-lg bg-background border border-border rounded-xl p-1 h-auto mb-8">
                <TabsTrigger 
                  value="details"
                  className="flex-1 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  التفاصيل
                </TabsTrigger>
                <TabsTrigger 
                  value="ingredients"
                  className="flex-1 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  المكونات
                </TabsTrigger>
                <TabsTrigger 
                  value="reviews"
                  className="flex-1 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  التقييمات
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="bg-card border border-border rounded-2xl p-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold mb-4">الفوائد</h3>
                    <ul className="space-y-2">
                      {product.benefits?.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-primary" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">طريقة الاستخدام</h3>
                    <p className="text-muted-foreground">{product.usage}</p>
                    {product.weight && (
                      <div className="mt-4">
                        <h3 className="font-semibold mb-2">الحجم</h3>
                        <p className="text-muted-foreground">{product.weight}</p>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="ingredients" className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-semibold mb-4">المكونات</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients?.map((ingredient, i) => (
                    <Badge key={i} variant="secondary" className="text-sm py-1 px-3">
                      {ingredient}
                    </Badge>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="bg-card border border-border rounded-2xl p-6">
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-border pb-6 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-semibold">
                              {review.userName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{review.userName}</p>
                            {review.verified && (
                              <p className="text-xs text-muted-foreground">مشتري موثق</p>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i}
                              className={cn(
                                "h-4 w-4",
                                i < review.rating ? 'fill-primary text-primary' : 'text-muted'
                              )}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="py-12 lg:py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold text-foreground mb-8">منتجات ذات صلة</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
