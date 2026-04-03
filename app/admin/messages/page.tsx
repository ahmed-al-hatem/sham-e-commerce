'use client'

import { MessageSquare, Mail, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

// Sample messages for display
const sampleMessages = [
  {
    id: '1',
    name: 'فاطمة النور',
    email: 'fatima@example.com',
    phone: '+963 912 345 678',
    subject: 'استفسار عن منتج زيت الأرغان',
    message: 'مرحباً، أود الاستفسار عن توفر زيت الأرغان بحجم 250ml وهل هو متاح للشحن لتركيا؟',
    date: '2024-01-15',
    read: false,
  },
  {
    id: '2',
    name: 'محمود حسن',
    email: 'mahmoud@example.com',
    phone: '+963 955 123 456',
    subject: 'مشكلة في الطلب',
    message: 'أرسلت طلباً منذ أسبوع ولم أتلق أي تحديث. رقم الطلب: SH123456',
    date: '2024-01-14',
    read: true,
  },
  {
    id: '3',
    name: 'سمر الأحمد',
    email: 'samar@example.com',
    phone: '+966 55 987 6543',
    subject: 'طلب منتج جديد',
    message: 'هل ستتوفرون على زيت خشب الأرز الطبيعي في المستقبل؟ أبحث عنه منذ فترة.',
    date: '2024-01-12',
    read: true,
  },
]

export default function AdminMessagesPage() {
  const unreadCount = sampleMessages.filter((m) => !m.read).length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">الرسائل</h1>
        {unreadCount > 0 && (
          <Badge className="bg-primary text-primary-foreground">{unreadCount} جديد</Badge>
        )}
      </div>

      <div className="space-y-4">
        {sampleMessages.map((msg) => (
          <div
            key={msg.id}
            className={`bg-card border rounded-2xl p-5 ${
              !msg.read ? 'border-primary/30 bg-primary/5' : 'border-border'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold">{msg.name.charAt(0)}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{msg.name}</p>
                    {!msg.read && (
                      <span className="inline-block w-2 h-2 rounded-full bg-primary" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{msg.subject}</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">{msg.date}</span>
            </div>

            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{msg.message}</p>

            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Mail className="h-3 w-3" />
                {msg.email}
              </span>
              <span className="flex items-center gap-1" dir="ltr">
                <Phone className="h-3 w-3" />
                {msg.phone}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-secondary/50 rounded-xl text-sm text-muted-foreground flex items-center gap-2">
        <MessageSquare className="h-4 w-4" />
        هذه الرسائل تجريبية. في الإصدار الكامل ستُحمَّل من قاعدة البيانات.
      </div>
    </div>
  )
}
