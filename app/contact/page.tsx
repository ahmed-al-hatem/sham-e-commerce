'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, MessageCircle, Send, Check } from 'lucide-react'
import { StoreProvider } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const contactInfo = [
  {
    icon: Mail,
    title: 'البريد الإلكتروني',
    value: 'info@sham-store.com',
    link: 'mailto:info@sham-store.com'
  },
  {
    icon: Phone,
    title: 'الهاتف',
    value: '+963 999 999 999',
    link: 'tel:+963999999999'
  },
  {
    icon: MessageCircle,
    title: 'واتساب',
    value: 'تواصل معنا',
    link: 'https://wa.me/963999999999'
  },
  {
    icon: MapPin,
    title: 'العنوان',
    value: 'دمشق، سوريا',
    link: null
  }
]

function ContactContent() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-12 lg:py-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              تواصل معنا
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نحن هنا لمساعدتك! لا تتردد في التواصل معنا لأي استفسار أو مساعدة
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Contact info */}
              <div className="lg:col-span-1">
                <h2 className="text-xl font-semibold mb-6">معلومات التواصل</h2>
                <div className="space-y-4">
                  {contactInfo.map((item, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{item.title}</p>
                        {item.link ? (
                          <a 
                            href={item.link}
                            target={item.link.startsWith('http') ? '_blank' : undefined}
                            rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="font-medium hover:text-primary transition-colors"
                            dir={item.title === 'الهاتف' ? 'ltr' : undefined}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="font-medium">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-primary/5 rounded-2xl">
                  <h3 className="font-semibold mb-2">ساعات العمل</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>السبت - الخميس: 9 صباحاً - 9 مساءً</p>
                    <p>الجمعة: 2 ظهراً - 9 مساءً</p>
                  </div>
                </div>
              </div>

              {/* Contact form */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-2xl p-6 lg:p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-olive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="h-8 w-8 text-olive" />
                      </div>
                      <h2 className="text-xl font-bold mb-2">شكراً لتواصلك معنا!</h2>
                      <p className="text-muted-foreground">
                        تم استلام رسالتك وسنقوم بالرد عليك في أقرب وقت
                      </p>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-xl font-semibold mb-6">أرسل لنا رسالة</h2>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="name" className="mb-2 block">الاسم الكامل</Label>
                            <Input id="name" required placeholder="أدخل اسمك" />
                          </div>
                          <div>
                            <Label htmlFor="email" className="mb-2 block">البريد الإلكتروني</Label>
                            <Input id="email" type="email" required placeholder="example@email.com" />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="phone" className="mb-2 block">رقم الهاتف (اختياري)</Label>
                          <Input id="phone" type="tel" placeholder="+963 xxx xxx xxx" dir="ltr" className="text-left" />
                        </div>
                        <div>
                          <Label htmlFor="subject" className="mb-2 block">الموضوع</Label>
                          <Input id="subject" required placeholder="موضوع الرسالة" />
                        </div>
                        <div>
                          <Label htmlFor="message" className="mb-2 block">الرسالة</Label>
                          <Textarea 
                            id="message" 
                            required 
                            placeholder="اكتب رسالتك هنا..."
                            rows={5}
                          />
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg rounded-xl"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            'جاري الإرسال...'
                          ) : (
                            <>
                              <Send className="ml-2 h-5 w-5" />
                              إرسال الرسالة
                            </>
                          )}
                        </Button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default function ContactPage() {
  return (
    <StoreProvider>
      <ContactContent />
    </StoreProvider>
  )
}
