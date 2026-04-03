'use client'

import { useMemo } from 'react'
import { Users, ShoppingBag, TrendingUp } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { Badge } from '@/components/ui/badge'

interface CustomerSummary {
  email: string
  name: string
  orderCount: number
  totalSpent: number
  lastOrderDate: string
}

export default function AdminCustomersPage() {
  const { orders, formatPrice } = useStore()

  const customers = useMemo<CustomerSummary[]>(() => {
    const map = new Map<string, CustomerSummary>()
    for (const order of orders) {
      const key = order.customerInfo.email
      const existing = map.get(key)
      if (existing) {
        existing.orderCount++
        existing.totalSpent += order.total
        if (order.date > existing.lastOrderDate) existing.lastOrderDate = order.date
      } else {
        map.set(key, {
          email: key,
          name: `${order.customerInfo.firstName} ${order.customerInfo.lastName}`,
          orderCount: 1,
          totalSpent: order.total,
          lastOrderDate: order.date,
        })
      }
    }
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent)
  }, [orders])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">العملاء</h1>
        <Badge variant="secondary">{customers.length} عميل</Badge>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'إجمالي العملاء', value: customers.length, icon: Users, color: 'text-primary' },
          {
            label: 'إجمالي الطلبات',
            value: orders.length,
            icon: ShoppingBag,
            color: 'text-blue-500',
          },
          {
            label: 'متوسط قيمة الطلب',
            value:
              orders.length > 0
                ? formatPrice(orders.reduce((s, o) => s + o.total, 0) / orders.length)
                : '—',
            icon: TrendingUp,
            color: 'text-green-600',
          },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-card border border-border rounded-2xl p-5">
              <Icon className={`h-5 w-5 ${s.color} mb-3`} />
              <p className="text-xl font-bold mb-1">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          )
        })}
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {customers.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Users className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p>لا توجد بيانات عملاء بعد</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary/50 border-b border-border">
                <tr className="text-muted-foreground">
                  <th className="text-right px-4 py-3 font-medium">الاسم</th>
                  <th className="text-right px-4 py-3 font-medium">البريد الإلكتروني</th>
                  <th className="text-right px-4 py-3 font-medium">الطلبات</th>
                  <th className="text-right px-4 py-3 font-medium">إجمالي الإنفاق</th>
                  <th className="text-right px-4 py-3 font-medium">آخر طلب</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {customers.map((c) => (
                  <tr key={c.email} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{c.name}</td>
                    <td className="px-4 py-3 text-muted-foreground" dir="ltr">
                      {c.email}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary">{c.orderCount}</Badge>
                    </td>
                    <td className="px-4 py-3 font-semibold text-primary">
                      {formatPrice(c.totalSpent)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(c.lastOrderDate).toLocaleDateString('ar-SA')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
