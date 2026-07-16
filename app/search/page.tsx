import { Suspense } from 'react'

import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { WhatsAppButton } from '@/components/whatsapp-button'

import { SearchContent } from './search-content'

function SearchFallback() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <p className="text-muted-foreground" role="status">
        جارٍ تحميل نتائج البحث...
      </p>
    </main>
  )
}

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Suspense fallback={<SearchFallback />}>
        <SearchContent />
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
