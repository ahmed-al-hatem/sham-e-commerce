'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

const FALLBACK_IMAGE = '/placeholder.jpg'

interface ProductGalleryProps {
  images: string[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [failedImageSources, setFailedImageSources] = useState<Set<string>>(
    () => new Set()
  )
  
  // Ensure we have at least one image
  const galleryImages = images.length > 0 ? images : [FALLBACK_IMAGE]
  const hasMultipleImages = galleryImages.length > 1
  const getImageSource = (index: number) => {
    const source = galleryImages[index] ?? FALLBACK_IMAGE

    return failedImageSources.has(source)
      ? FALLBACK_IMAGE
      : source
  }

  const handleImageError = (index: number) => {
    const source = galleryImages[index] ?? FALLBACK_IMAGE
    if (source === FALLBACK_IMAGE || failedImageSources.has(source)) return

    setFailedImageSources((current) => {
      if (current.has(source)) return current

      const next = new Set(current)
      next.add(source)
      return next
    })
  }

  const goToNext = () => {
    setSelectedIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const goToPrev = () => {
    setSelectedIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary group">
        <Image
          src={getImageSource(selectedIndex)}
          alt={`${productName} - صورة ${selectedIndex + 1}`}
          fill
          className="object-cover transition-transform duration-300"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          onError={() => handleImageError(selectedIndex)}
        />
        
        {/* Navigation arrows */}
        {hasMultipleImages && (
          <>
            <button
              onClick={goToPrev}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
              aria-label="الصورة السابقة"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              onClick={goToNext}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
              aria-label="الصورة التالية"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Image counter */}
        {hasMultipleImages && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm text-sm">
            {selectedIndex + 1} / {galleryImages.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {hasMultipleImages && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {galleryImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "relative w-20 h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all",
                selectedIndex === index
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-transparent hover:border-primary/50"
              )}
              aria-label={`عرض الصورة ${index + 1}`}
            >
              <Image
                src={getImageSource(index)}
                alt={`${productName} - مصغرة ${index + 1}`}
                fill
                className="object-cover"
                sizes="80px"
                onError={() => handleImageError(index)}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
