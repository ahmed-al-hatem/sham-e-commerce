'use client'

import { ReactNode } from 'react'
import { StoreProvider } from '@/lib/store-context'
import { Toaster } from 'sonner'

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <StoreProvider>
      {children}
      <Toaster
        position="bottom-center"
        dir="rtl"
        richColors
        toastOptions={{
          style: { fontFamily: 'inherit' },
        }}
      />
    </StoreProvider>
  )
}
