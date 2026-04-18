'use client'

import { Store, Globe, Mail, Phone, MessageCircle, Truck, Shield } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { useState } from 'react'

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">إعدادات المتجر</h1>

      <div className="space-y-6 max-w-2xl">
        {/* Store info */}
        <section className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Store className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">معلومات المتجر</h2>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">اسم المتجر</Label>
              <Input defaultValue="شام للمنتجات الطبيعية" />
            </div>
            <div>
              <Label className="mb-2 block">وصف المتجر</Label>
              <Textarea
                defaultValue="متجر شام للمنتجات الطبيعية - نقدم لكم أجود المنتجات الطبيعية للعناية بالجمال والصحة."
                rows={3}
              />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Mail className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">معلومات التواصل</h2>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">البريد الإلكتروني</Label>
              <Input defaultValue="info@sham-store.com" dir="ltr" className="text-left" />
            </div>
            <div>
              <Label className="mb-2 block">رقم الهاتف / واتساب</Label>
              <Input defaultValue="+963 999 999 999" dir="ltr" className="text-left" />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Shield className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">الميزات</h2>
          </div>
          <div className="space-y-4">
            {[
              { label: 'تفعيل الشحن المجاني', description: 'شحن مجاني للطلبات فوق 200 ر.س', defaultChecked: true },
              { label: 'عرض تقييمات المنتجات', description: 'إظهار تقييمات العملاء على صفحات المنتجات', defaultChecked: true },
              { label: 'تفعيل قائمة المفضلة', description: 'السماح للعملاء بحفظ منتجاتهم المفضلة', defaultChecked: true },
              { label: 'الطلب كضيف', description: 'السماح بالشراء دون إنشاء حساب', defaultChecked: true },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                <Switch defaultChecked={item.defaultChecked} />
              </div>
            ))}
          </div>
        </section>

        <Button
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={handleSave}
        >
          {saved ? 'تم الحفظ' : 'حفظ الإعدادات'}
        </Button>
      </div>
    </div>
  )
}
