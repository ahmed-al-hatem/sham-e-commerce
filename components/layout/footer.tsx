import Link from 'next/link'
import { Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react'
import { categories } from '@/lib/data'

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-3xl font-bold text-primary inline-block mb-4">
              شام
            </Link>
            <p className="text-background/70 mb-6 leading-relaxed">
              متجر شام للمنتجات الطبيعية - نقدم لكم أجود المنتجات الطبيعية للعناية بالجمال والصحة.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-background/70 hover:text-primary transition-colors" aria-label="فيسبوك">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors" aria-label="انستغرام">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors" aria-label="تويتر">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://wa.me/963999999999" className="text-background/70 hover:text-primary transition-colors" aria-label="واتساب">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-lg mb-4">الأقسام</h3>
            <ul className="space-y-3">
              {categories.slice(0, 6).map(category => (
                <li key={category.id}>
                  <Link 
                    href={`/categories/${category.slug}`}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-background/70 hover:text-primary transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/70 hover:text-primary transition-colors">
                  تواصل معنا
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-background/70 hover:text-primary transition-colors">
                  سياسة الشحن
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-background/70 hover:text-primary transition-colors">
                  سياسة الاسترجاع
                </Link>
              </li>
              <li>
                <Link href="/profile" className="text-background/70 hover:text-primary transition-colors">
                  حسابي
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-background/70">
              <li>
                <span className="block text-sm text-background/50 mb-1">البريد الإلكتروني</span>
                info@sham-store.com
              </li>
              <li>
                <span className="block text-sm text-background/50 mb-1">الهاتف</span>
                <span dir="ltr">+963 999 999 999</span>
              </li>
              <li>
                <span className="block text-sm text-background/50 mb-1">واتساب</span>
                <a href="https://wa.me/963999999999" className="hover:text-primary transition-colors">
                  تواصل عبر واتساب
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © 2024 شام. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6 text-sm flex-wrap justify-center md:justify-start">
              <Link href="/privacy" className="text-background/50 hover:text-background transition-colors">
                سياسة الخصوصية
              </Link>
              <Link href="/terms" className="text-background/50 hover:text-background transition-colors">
                الشروط والأحكام
              </Link>
              <Link href="/admin" className="text-background/30 hover:text-background/60 transition-colors text-xs">
                لوحة الإدارة
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
