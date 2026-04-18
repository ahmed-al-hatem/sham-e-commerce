'use client'

import { useMemo } from 'react'
import { BarChart2, TrendingUp, ShoppingCart, Package } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { products, categories } from '@/lib/data'
import { OrderStatus, orderStatusLabels } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function AdminAnalyticsPage() {
  const { orders, formatPrice } = useStore()

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((s, o) => s + o.total, 0)
    const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0

    // Status breakdown
    const statusBreakdown: Record<string, number> = {}
    for (const o of orders) {
      statusBreakdown[o.status] = (statusBreakdown[o.status] ?? 0) + 1
    }

    // Top products by appearance in orders
    const productMap = new Map<string, { name: string; count: number; revenue: number }>()
    for (const order of orders) {
      for (const item of order.items) {
        const existing = productMap.get(item.product.id)
        const itemRevenue = (item.variant?.price ?? item.product.price) * item.quantity
        if (existing) {
          existing.count += item.quantity
          existing.revenue += itemRevenue
        } else {
          productMap.set(item.product.id, {
            name: item.product.name,
            count: item.quantity,
            revenue: itemRevenue,
          })
        }
      }
    }

    const topProducts = Array.from(productMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5)

    // Category breakdown
    const categoryMap = new Map<string, number>()
    for (const p of products) {
      categoryMap.set(p.categorySlug, (categoryMap.get(p.categorySlug) ?? 0) + 1)
    }

    return { totalRevenue, avgOrderValue, statusBreakdown, topProducts }
  }, [orders])

  const statuses = Object.keys(orderStatusLabels) as OrderStatus[]
  const maxStatus = Math.max(...statuses.map((s) => stats.statusBreakdown[s] ?? 0), 1)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">الإحصائيات والتحليلات</h1>

      {/* KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'إجمالي المبيعات', value: formatPrice(stats.totalRevenue), icon: TrendingUp, color: 'text-primary' },
          { label: 'إجمالي الطلبات', value: orders.length, icon: ShoppingCart, color: 'text-blue-500' },
          { label: 'متوسط قيمة الطلب', value: formatPrice(stats.avgOrderValue), icon: BarChart2, color: 'text-green-600' },
          { label: 'عدد المنتجات', value: products.length, icon: Package, color: 'text-purple-500' },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-card border border-border rounded-2xl p-5">
              <Icon className={`h-5 w-5 ${s.color} mb-3`} />
              <p className="text-2xl font-bold mb-1">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Status breakdown */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="font-semibold mb-5">توزيع حالات الطلبات</h2>
          {orders.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">لا توجد بيانات</p>
          ) : (
            <div className="space-y-4">
              {statuses.map((status) => {
                const count = stats.statusBreakdown[status] ?? 0
                const pct = Math.round((count / maxStatus) * 100)
                return (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{orderStatusLabels[status]}</span>
                      <span className="font-semibold">{count}</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Top products */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="font-semibold mb-5">أعلى المنتجات مبيعاً</h2>
          {stats.topProducts.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">لا توجد مبيعات بعد</p>
          ) : (
            <div className="space-y-3">
              {stats.topProducts.map((p, i) => (
                <div key={p.name} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="flex-1 text-sm line-clamp-1">{p.name}</span>
                  <div className="text-left shrink-0">
                    <p className="text-sm font-semibold text-primary">{formatPrice(p.revenue)}</p>
                    <p className="text-xs text-muted-foreground">{p.count} وحدة</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Category breakdown */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="font-semibold mb-5">المنتجات حسب القسم</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const count = products.filter((p) => p.categorySlug === cat.slug).length
            return (
              <div key={cat.slug} className="text-center p-3 bg-secondary rounded-xl">
                <p className="text-2xl font-bold text-primary mb-1">{count}</p>
                <p className="text-xs text-muted-foreground">{cat.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
