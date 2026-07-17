'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/store-context'
import { Product } from '@/lib/types'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const FALLBACK_IMAGE = '/placeholder.jpg'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [failedImageSource, setFailedImageSource] = useState<string | null>(null)
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, formatPrice } = useStore()
  const inWishlist = isInWishlist(product.id)
  const primaryImageSource = product.images[0]
  const imageSource = !primaryImageSource || failedImageSource === primaryImageSource
    ? FALLBACK_IMAGE
    : primaryImageSource
  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0

  return (
    <div className={cn(
      "group bg-card rounded-2xl overflow-hidden border border-border hover-lift",
      className
    )}>
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <Link href={`/products/${product.id}`}>
          <Image
            src={imageSource}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            onError={() => {
              if (imageSource !== FALLBACK_IMAGE) setFailedImageSource(imageSource)
            }}
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-olive text-background">جديد</Badge>
          )}
          {discount > 0 && (
            <Badge className="bg-destructive text-destructive-foreground">
              {discount}%-
            </Badge>
          )}
          {product.isBestSeller && (
            <Badge className="bg-primary text-primary-foreground">الأكثر مبيعاً</Badge>
          )}
        </div>

        {/* Quick actions */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="secondary"
            size="icon"
            className="h-9 w-9 rounded-full bg-background/90 backdrop-blur-sm hover:bg-background"
            onClick={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product)}
            aria-label={inWishlist ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
          >
            <Heart className={cn("h-4 w-4", inWishlist && "fill-primary text-primary")} />
          </Button>
        </div>

        {/* Add to cart button */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform">
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
            onClick={() => {
              addToCart(product)
              toast.success('تمت الإضافة للسلة', {
                description: product.name,
              })
            }}
          >
            <ShoppingBag className="ml-2 h-4 w-4" />
            أضف للسلة
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <Link href={`/categories/${product.categorySlug}`}>
          <p className="text-xs text-muted-foreground mb-1 hover:text-primary transition-colors">
            {product.category}
          </p>
        </Link>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-lg font-bold text-foreground">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
