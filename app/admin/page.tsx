'use client'

import Link from 'next/link'
import {
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  ArrowUpRight,
  Clock,
  CheckCircle,
  Truck,
  AlertCircle,
} from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { products, categories } from '@/lib/data'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export default function AdminDashboard() {
  const { orders, formatPrice } = useStore()

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0)
  const pendingOrders = orders.filter((o) => o.status === 'pending').length
  const shippedOrders = orders.filter((o) => o.status === 'shipped').length
  const deliveredOrders = orders.filter((o) => o.status === 'delivered').length

  const stats = [
    {
      label: 'إجمالي المبيعات',
      value: formatPrice(totalRevenue),
      icon: TrendingUp,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: 'إجمالي الطلبات',
      value: orders.length.toString(),
      icon: ShoppingCart,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      label: 'المنتجات',
      value: products.length.toString(),
      icon: Package,
      color: 'text-green-600',
      bg: 'bg-green-600/10',
    },
    {
      label: 'الأقسام',
      value: categories.length.toString(),
      icon: Users,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
    },
  ]

  const statusConfig: Record<string, { label: string; color: string; icon: typeof Clock }> = {
    pending: { label: 'في الانتظار', color: 'bg-secondary text-foreground', icon: Clock },
    processing: { label: 'قيد المعالجة', color: 'bg-amber-100 text-amber-700', icon: AlertCircle },
    shipped: { label: 'تم الشحن', color: 'bg-primary/10 text-primary', icon: Truck },
    delivered: { label: 'تم التسليم', color: 'bg-green-100 text-green-700', icon: CheckCircle },
    cancelled: { label: 'ملغي', color: 'bg-destructive/10 text-destructive', icon: AlertCircle },
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
        <p className="text-muted-foreground text-sm mt-1">مرحباً بك في إدارة متجر شام</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-card border border-border rounded-2xl p-5">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', stat.bg)}>
                <Icon className={cn('h-5 w-5', stat.color)} />
              </div>
              <p className="text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Order status summary */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'طلبات جديدة', count: pendingOrders, color: 'text-amber-600' },
          { label: 'تم شحنها', count: shippedOrders, color: 'text-primary' },
          { label: 'تم التسليم', count: deliveredOrders, color: 'text-green-600' },
        ].map((item) => (
          <div key={item.label} className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between">
            <span className="text-muted-foreground">{item.label}</span>
            <span className={cn('text-2xl font-bold', item.color)}>{item.count}</span>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold">آخر الطلبات</h2>
          <Link href="/admin/orders" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1">
            عرض الكل
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {orders.length === 0 ? (
          <p className="text-muted-foreground text-sm py-8 text-center">لا توجد طلبات بعد</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-right pb-3 font-medium">رقم الطلب</th>
                  <th className="text-right pb-3 font-medium">العميل</th>
                  <th className="text-right pb-3 font-medium">الإجمالي</th>
                  <th className="text-right pb-3 font-medium">الحالة</th>
                  <th className="text-right pb-3 font-medium">التاريخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.slice(0, 8).map((order) => {
                  const cfg = statusConfig[order.status] ?? statusConfig.pending
                  const Icon = cfg.icon
                  return (
                    <tr key={order.id} className="hover:bg-secondary/50 transition-colors">
                      <td className="py-3 font-mono font-medium">#{order.id}</td>
                      <td className="py-3">
                        {order.customerInfo.firstName} {order.customerInfo.lastName}
                      </td>
                      <td className="py-3 font-semibold text-primary">{formatPrice(order.total)}</td>
                      <td className="py-3">
                        <span className={cn('inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium', cfg.color)}>
                          <Icon className="h-3 w-3" />
                          {cfg.label}
                        </span>
                      </td>
                      <td className="py-3 text-muted-foreground">
                        {new Date(order.date).toLocaleDateString('ar-SA')}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
