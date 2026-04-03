'use client'

import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/963999999999?text=مرحباً، أريد الاستفسار عن منتجاتكم"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50"
    >
      <Button
        size="lg"
        className="rounded-full h-14 w-14 bg-[#25D366] hover:bg-[#128C7E] text-white shadow-lg hover:shadow-xl transition-all"
        aria-label="تواصل عبر واتساب"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    </a>
  )
}
