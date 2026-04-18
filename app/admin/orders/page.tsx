'use client'

import { useState, useMemo } from 'react'
import { Search, Filter, Eye, CheckCircle, Truck, Clock, AlertCircle, X } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Order, OrderStatus, orderStatusLabels } from '@/lib/types'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

const statusColors: Record<OrderStatus, string> = {
  pending: 'bg-secondary text-foreground',
  processing: 'bg-amber-100 text-amber-700',
  shipped: 'bg-blue-100 text-blue-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-destructive/10 text-destructive',
}

export default function AdminOrdersPage() {
  const { orders, formatPrice } = useStore()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        !search ||
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.customerInfo.email.toLowerCase().includes(search.toLowerCase()) ||
        `${o.customerInfo.firstName} ${o.customerInfo.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase())
      const matchStatus = statusFilter === 'all' || o.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [orders, search, statusFilter])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">إدارة الطلبات</h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث برقم الطلب أو اسم العميل..."
            className="pr-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as typeof statusFilter)}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="h-4 w-4 ml-2" />
            <SelectValue placeholder="فلترة حسب الحالة" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">جميع الطلبات</SelectItem>
            {(Object.keys(orderStatusLabels) as OrderStatus[]).map((s) => (
              <SelectItem key={s} value={s}>
                {orderStatusLabels[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <AlertCircle className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p>لا توجد طلبات مطابقة</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary/50">
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-right px-4 py-3 font-medium">رقم الطلب</th>
                  <th className="text-right px-4 py-3 font-medium">العميل</th>
                  <th className="text-right px-4 py-3 font-medium">المنتجات</th>
                  <th className="text-right px-4 py-3 font-medium">الإجمالي</th>
                  <th className="text-right px-4 py-3 font-medium">الحالة</th>
                  <th className="text-right px-4 py-3 font-medium">التاريخ</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-mono font-semibold">#{order.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium">
                        {order.customerInfo.firstName} {order.customerInfo.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">{order.customerInfo.email}</p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {order.items.length} منتج
                    </td>
                    <td className="px-4 py-3 font-semibold text-primary">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          'inline-block px-2 py-1 rounded-full text-xs font-medium',
                          statusColors[order.status]
                        )}
                      >
                        {orderStatusLabels[order.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(order.date).toLocaleDateString('ar-SA')}
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedOrder(order)}
                        aria-label="عرض الطلب"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order detail dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تفاصيل الطلب #{selectedOrder?.id}</DialogTitle>
            <DialogDescription>
              {selectedOrder && new Date(selectedOrder.date).toLocaleDateString('ar-SA')}
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6 mt-2">
              {/* Customer */}
              <div>
                <h3 className="font-semibold mb-2">معلومات العميل</h3>
                <div className="bg-secondary rounded-xl p-4 text-sm space-y-1">
                  <p>
                    {selectedOrder.customerInfo.firstName} {selectedOrder.customerInfo.lastName}
                  </p>
                  <p className="text-muted-foreground">{selectedOrder.customerInfo.email}</p>
                  <p dir="ltr" className="text-left text-muted-foreground">
                    {selectedOrder.customerInfo.phone}
                  </p>
                </div>
              </div>

              {/* Address */}
              <div>
                <h3 className="font-semibold mb-2">عنوان الشحن</h3>
                <div className="bg-secondary rounded-xl p-4 text-sm space-y-1 text-muted-foreground">
                  <p>{selectedOrder.address.street}</p>
                  <p>
                    {selectedOrder.address.city}، {selectedOrder.address.country}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div>
                <h3 className="font-semibold mb-2">المنتجات</h3>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm bg-secondary rounded-xl p-3">
                      <span>
                        {item.product.name}
                        {item.variant && ` (${item.variant.name})`} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        {formatPrice((item.variant?.price ?? item.product.price) * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="border-t border-border pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>المجموع الفرعي</span>
                  <span>{formatPrice(selectedOrder.subtotal)}</span>
                </div>
                {selectedOrder.discount ? (
                  <div className="flex justify-between text-green-600">
                    <span>الخصم {selectedOrder.couponCode && `(${selectedOrder.couponCode})`}</span>
                    <span>- {formatPrice(selectedOrder.discount)}</span>
                  </div>
                ) : null}
                <div className="flex justify-between text-muted-foreground">
                  <span>الشحن</span>
                  <span>{selectedOrder.shipping === 0 ? 'مجاني' : formatPrice(selectedOrder.shipping)}</span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t border-border">
                  <span>الإجمالي</span>
                  <span className="text-primary">{formatPrice(selectedOrder.total)}</span>
                </div>
              </div>

              {/* Payment */}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">طريقة الدفع</span>
                <span className="font-medium">{selectedOrder.paymentMethodAr}</span>
              </div>

              {selectedOrder.notes && (
                <div>
                  <h3 className="font-semibold mb-1 text-sm">ملاحظات</h3>
                  <p className="text-sm text-muted-foreground bg-secondary rounded-xl p-3">
                    {selectedOrder.notes}
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
