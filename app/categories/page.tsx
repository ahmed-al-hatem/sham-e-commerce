import Link from 'next/link'
import Image from 'next/image'
import { StoreProvider } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { categories } from '@/lib/data'

export const metadata = {
  title: 'الأقسام | شام',
  description: 'تصفح جميع أقسام منتجات شام الطبيعية'
}

export default function CategoriesPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-secondary py-12 lg:py-16">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                جميع الأقسام
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                اكتشفي مجموعتنا الواسعة من المنتجات الطبيعية للعناية بجمالك وصحتك
              </p>
            </div>
          </section>

          {/* Categories grid */}
          <section className="py-12 lg:py-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {categories.map((category) => (
                  <Link 
                    key={category.id}
                    href={`/categories/${category.slug}`}
                    className="group"
                  >
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary hover-lift">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h2 className="text-2xl font-bold text-background mb-2">
                          {category.name}
                        </h2>
                        <p className="text-background/70 mb-3">
                          {category.description}
                        </p>
                        <span className="inline-flex items-center text-primary text-sm font-medium">
                          {category.productCount} منتج
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </StoreProvider>
  )
}
