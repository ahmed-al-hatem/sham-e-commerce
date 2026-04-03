'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden bg-gradient-to-bl from-cream via-background to-secondary">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-olive/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1 text-center lg:text-right">
            <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wider">
              منتجات طبيعية 100%
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              جمالك الطبيعي
              <span className="block text-primary mt-2">يبدأ من هنا</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed text-pretty">
              اكتشفي مجموعتنا الفريدة من الزيوت الطبيعية والخلطات العشبية المصممة خصيصاً للعناية بجمالك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/categories">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl"
                >
                  تسوقي الآن
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-foreground/20 hover:border-primary hover:text-primary px-8 py-6 text-lg rounded-xl"
                >
                  اكتشفي قصتنا
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 flex justify-center lg:justify-start gap-8 lg:gap-12">
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-foreground">+500</p>
                <p className="text-sm text-muted-foreground">منتج طبيعي</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-foreground">+10K</p>
                <p className="text-sm text-muted-foreground">عميل سعيد</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-foreground">4.9</p>
                <p className="text-sm text-muted-foreground">تقييم العملاء</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
              <div className="absolute inset-4 bg-primary/10 rounded-full" />
              <div className="relative z-10 rounded-3xl overflow-hidden aspect-square bg-secondary">
                <Image
                  src="/images/hero-product.jpg"
                  alt="منتجات شام الطبيعية"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 lg:bottom-8 lg:-right-8 bg-card border border-border rounded-2xl p-4 shadow-lg z-20">
                <p className="text-sm text-muted-foreground">خصم حتى</p>
                <p className="text-2xl font-bold text-primary">40%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
