import { StoreProvider } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/home/hero'
import { CategoriesSection } from '@/components/home/categories-section'
import { ProductsSection } from '@/components/home/products-section'
import { TrustBadges } from '@/components/trust-badges'
import { ReviewsSection } from '@/components/home/reviews-section'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function HomePage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <CategoriesSection />
          <ProductsSection />
          <TrustBadges />
          <ReviewsSection />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </StoreProvider>
  )
}
