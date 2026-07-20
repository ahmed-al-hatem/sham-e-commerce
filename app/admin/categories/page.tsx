'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Plus, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { categories } from '@/lib/data'

export default function AdminCategoriesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">إدارة الأقسام</h1>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" size="sm">
          <Plus className="ml-2 h-4 w-4" />
          قسم جديد
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-card border border-border rounded-2xl overflow-hidden group"
          >
            <div className="relative h-40 bg-secondary">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-foreground/20" />
              <div className="absolute bottom-0 inset-x-0 p-4">
                <h2 className="text-background font-bold text-lg">{category.name}</h2>
                <p className="text-background/80 text-sm">{category.nameEn}</p>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <Badge variant="secondary">{category.productCount} منتج</Badge>
                <p className="text-xs text-muted-foreground mt-1">{category.description}</p>
              </div>
              <Link href={`/categories/${category.slug}`} target="_blank">
                <Button variant="ghost" size="icon">
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
