'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tag,
  BarChart2,
  Settings,
  Menu,
  X,
  LogOut,
  Ticket,
  Star,
  Truck,
  MessageSquare,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

// ── Admin guard (client-side mock) ──────────────────────────
// In production this would verify a real admin session/role.
const ADMIN_PASSWORD = 'admin123'
const ADMIN_AUTH_KEY = 'admin_authed'

const navItems = [
  { href: '/admin', label: 'لوحة التحكم', icon: LayoutDashboard, exact: true },
  { href: '/admin/orders', label: 'الطلبات', icon: ShoppingCart },
  { href: '/admin/products', label: 'المنتجات', icon: Package },
  { href: '/admin/categories', label: 'الأقسام', icon: Tag },
  { href: '/admin/customers', label: 'العملاء', icon: Users },
  { href: '/admin/coupons', label: 'كوبونات الخصم', icon: Ticket },
  { href: '/admin/reviews', label: 'التقييمات', icon: Star },
  { href: '/admin/shipping', label: 'الشحن', icon: Truck },
  { href: '/admin/messages', label: 'الرسائل', icon: MessageSquare },
  { href: '/admin/analytics', label: 'الإحصائيات', icon: BarChart2 },
  { href: '/admin/settings', label: 'الإعدادات', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [authReady, setAuthReady] = useState(false)
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        setAuthed(sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true')
      } catch {
        setAuthed(false)
      } finally {
        setAuthReady(true)
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  const updateAuthentication = (authenticated: boolean) => {
    setAuthed(authenticated)

    try {
      if (authenticated) {
        sessionStorage.setItem(ADMIN_AUTH_KEY, 'true')
      } else {
        sessionStorage.removeItem(ADMIN_AUTH_KEY)
      }
    } catch {
      // The mounted admin layout state still works when sessionStorage is unavailable.
    }
  }

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (password !== ADMIN_PASSWORD) {
      setError('كلمة المرور غير صحيحة')
      return
    }

    setError('')
    setPassword('')
    updateAuthentication(true)
  }

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
        <p className="text-sm text-muted-foreground">
          جارٍ تحميل لوحة الإدارة...
        </p>
      </div>
    )
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
        <div className="bg-card border border-border rounded-2xl p-8 w-full max-w-sm">
          <h1 className="text-xl font-bold text-center mb-6">دخول لوحة الإدارة</h1>
          <form onSubmit={handleLogin}>
            {error && (
              <div
                role="alert"
                className="mb-4 p-3 bg-destructive/10 text-destructive text-sm rounded-lg"
              >
                {error}
              </div>
            )}
            <label htmlFor="admin-password" className="sr-only">
              كلمة المرور
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                if (error) setError('')
              }}
              placeholder="كلمة المرور"
              className="w-full border border-border rounded-xl px-4 py-3 mb-4 bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              دخول
            </Button>
          </form>
          <p className="text-xs text-muted-foreground text-center mt-4">
            كلمة المرور التجريبية: admin123
          </p>
        </div>
      </div>
    )
  }

  const isActive = (item: (typeof navItems)[0]) => {
    if (item.exact) return pathname === item.href
    return pathname.startsWith(item.href)
  }

  const renderSidebar = (mobile = false) => (
    <nav className={cn('flex flex-col h-full', mobile && 'p-4')}>
      <div className="px-6 py-5 border-b border-border">
        <Link href="/admin" className="text-xl font-bold text-primary">
          شام — الإدارة
        </Link>
      </div>
      <ul className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item)
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors',
                  active
                    ? 'bg-primary text-primary-foreground font-medium'
                    : 'text-foreground hover:bg-secondary'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
      <div className="p-4 border-t border-border space-y-2">
        <Link href="/" target="_blank">
          <Button variant="outline" size="sm" className="w-full">
            عرض المتجر
          </Button>
        </Link>
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => updateAuthentication(false)}
        >
          <LogOut className="ml-2 h-4 w-4" />
          خروج
        </Button>
      </div>
    </nav>
  )

  return (
    <div className="min-h-screen flex bg-secondary/30">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-card border-l border-border fixed inset-y-0 right-0 z-40">
        {renderSidebar()}
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-64 bg-card border-l border-border transition-transform duration-300 lg:hidden',
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-bold text-primary">الإدارة</span>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        {renderSidebar(true)}
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:mr-64 min-h-screen flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-card border-b border-border px-4 h-14 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1" />
          <Badge variant="secondary" className="hidden sm:flex">
            وضع تجريبي
          </Badge>
        </header>

        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
