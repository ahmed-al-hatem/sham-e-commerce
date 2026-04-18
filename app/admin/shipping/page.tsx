'use client'

import { Truck, Globe, Clock, Package } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { FREE_SHIPPING_THRESHOLD } from '@/lib/data'

const zones = [
  { name: 'سوريا', nameEn: 'Syria', cost: 15, days: '2-4', flag: 'SY' },
  { name: 'السعودية', nameEn: 'Saudi Arabia', cost: 35, days: '5-7', flag: 'SA' },
  { name: 'الإمارات', nameEn: 'UAE', cost: 40, days: '5-7', flag: 'AE' },
  { name: 'الأردن', nameEn: 'Jordan', cost: 25, days: '3-5', flag: 'JO' },
  { name: 'لبنان', nameEn: 'Lebanon', cost: 20, days: '2-4', flag: 'LB' },
  { name: 'تركيا', nameEn: 'Turkey', cost: 45, days: '7-10', flag: 'TR' },
  { name: 'مصر', nameEn: 'Egypt', cost: 30, days: '5-8', flag: 'EG' },
  { name: 'العراق', nameEn: 'Iraq', cost: 30, days: '4-7', flag: 'IQ' },
]

export default function AdminShippingPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">إعدادات الشحن</h1>

      {/* Free shipping banner */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-8 flex items-center gap-4">
        <Truck className="h-6 w-6 text-green-600 shrink-0" />
        <div>
          <p className="font-semibold text-green-800">شحن مجاني</p>
          <p className="text-sm text-green-700">
            يُطبق الشحن المجاني تلقائياً على الطلبات التي تتجاوز{' '}
            <strong>{FREE_SHIPPING_THRESHOLD} ر.س</strong>
          </p>
        </div>
        <Badge className="mr-auto bg-green-600 text-white">نشط</Badge>
      </div>

      {/* Zones */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden mb-6">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">مناطق الشحن</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 border-b border-border">
              <tr className="text-muted-foreground">
                <th className="text-right px-4 py-3 font-medium">الدولة</th>
                <th className="text-right px-4 py-3 font-medium">تكلفة الشحن</th>
                <th className="text-right px-4 py-3 font-medium">مدة التوصيل</th>
                <th className="text-right px-4 py-3 font-medium">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {zones.map((zone) => (
                <tr key={zone.flag} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 font-medium">{zone.name}</td>
                  <td className="px-4 py-3 font-semibold">{zone.cost} ر.س</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 inline ml-1" />
                    {zone.days} أيام
                  </td>
                  <td className="px-4 py-3">
                    <Badge className="bg-green-100 text-green-700 border-0">نشط</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Packaging note */}
      <div className="bg-secondary rounded-2xl p-5 flex items-start gap-3">
        <Package className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
        <div className="text-sm text-muted-foreground">
          <p className="font-medium text-foreground mb-1">ملاحظة حول التغليف</p>
          <p>جميع المنتجات تُشحن في عبوات آمنة ومحكمة لضمان وصولها بحالة ممتازة. نستخدم مواد تغليف صديقة للبيئة.</p>
        </div>
      </div>
    </div>
  )
}
