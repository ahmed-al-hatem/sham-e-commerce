import type { Metadata, Viewport } from 'next'
import { Noto_Sans_Arabic } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from './providers'
import './globals.css'

const arabic = Noto_Sans_Arabic({ 
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'شام | منتجات طبيعية للجمال والعناية',
  description: 'متجر شام للمنتجات الطبيعية - زيوت طبيعية، خلطات عشبية، مكملات طبيعية، ومنتجات العناية بالبشرة والشعر والجسم. منتجات طبيعية 100% مع شحن سريع لجميع الدول.',
  keywords: ['منتجات طبيعية', 'زيوت طبيعية', 'خلطات عشبية', 'العناية بالبشرة', 'العناية بالشعر', 'متجر سوري', 'شام'],
  authors: [{ name: 'شام' }],
  creator: 'شام',
  openGraph: {
    title: 'شام | منتجات طبيعية للجمال والعناية',
    description: 'متجر شام للمنتجات الطبيعية - منتجات طبيعية 100% مع شحن سريع لجميع الدول',
    type: 'website',
    locale: 'ar_SY',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#D4AF37',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={arabic.variable} suppressHydrationWarning>
      <body className="font-sans antialiased arabic-text" suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
