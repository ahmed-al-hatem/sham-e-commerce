'use client'

import { Ticket, Check, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { coupons } from '@/lib/data'

export default function AdminCouponsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">كوبونات الخصم</h1>
        <Badge variant="secondary">{coupons.length} كوبون نشط</Badge>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 border-b border-border">
              <tr className="text-muted-foreground">
                <th className="text-right px-4 py-3 font-medium">الكود</th>
                <th className="text-right px-4 py-3 font-medium">نسبة الخصم</th>
                <th className="text-right px-4 py-3 font-medium">الحد الأدنى</th>
                <th className="text-right px-4 py-3 font-medium">الوصف</th>
                <th className="text-right px-4 py-3 font-medium">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {coupons.map((coupon) => (
                <tr key={coupon.code} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3">
                    <code className="font-mono font-bold bg-primary/10 text-primary px-2 py-1 rounded">
                      {coupon.code}
                    </code>
                  </td>
                  <td className="px-4 py-3 font-semibold text-green-600">
                    {coupon.discountPercent}%
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {coupon.minOrderAmount > 0 ? `${coupon.minOrderAmount} ر.س` : '—'}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{coupon.labelAr}</td>
                  <td className="px-4 py-3">
                    <Badge className="bg-green-100 text-green-700 border-0">
                      <Check className="h-3 w-3 ml-1" />
                      نشط
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 p-4 bg-secondary/50 rounded-xl text-sm text-muted-foreground">
        <Ticket className="h-4 w-4 inline ml-2" />
        لاختبار الكوبونات، استخدم أحد الأكواد أعلاه في صفحة إتمام الطلب.
      </div>
    </div>
  )
}
