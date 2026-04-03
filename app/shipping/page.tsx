import { Truck, Clock, MapPin, Package } from 'lucide-react'
import { StoreProvider } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'سياسة الشحن | شام',
  description: 'تعرف على سياسة الشحن والتوصيل في متجر شام'
}

const shippingInfo = [
  {
    icon: Truck,
    title: 'شحن داخلي',
    description: 'نوفر خدمة الشحن لجميع المحافظات السورية',
    details: ['التوصيل خلال 2-5 أيام عمل', 'رسوم الشحن 25 ر.س', 'شحن مجاني للطلبات فوق 200 ر.س']
  },
  {
    icon: MapPin,
    title: 'شحن دولي',
    description: 'نشحن لأكثر من 15 دولة عربية',
    details: ['التوصيل خلال 7-14 يوم عمل', 'رسوم الشحن حسب الدولة', 'تتبع الشحنة متاح']
  },
  {
    icon: Clock,
    title: 'أوقات المعالجة',
    description: 'نقوم بمعالجة الطلبات بسرعة',
    details: ['معالجة الطلب خلال 24 ساعة', 'إشعار بالشحن عبر الرسائل', 'رقم تتبع لكل شحنة']
  },
  {
    icon: Package,
    title: 'التغليف',
    description: 'تغليف آمن ومميز',
    details: ['تغليف صديق للبيئة', 'حماية كاملة للمنتجات', 'تغليف هدايا متاح']
  }
]

export default function ShippingPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="py-12 lg:py-16 bg-secondary">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                سياسة الشحن
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                نلتزم بتوصيل طلباتك بأسرع وقت وأفضل حالة
              </p>
            </div>
          </section>

          {/* Shipping info */}
          <section className="py-12 lg:py-16">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
                {shippingInfo.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-card border border-border rounded-2xl p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h2 className="font-semibold text-lg mb-2">{item.title}</h2>
                        <p className="text-muted-foreground mb-4">{item.description}</p>
                        <ul className="space-y-2">
                          {item.details.map((detail, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Detailed policy */}
              <div className="max-w-3xl mx-auto">
                <div className="bg-card border border-border rounded-2xl p-6 lg:p-8">
                  <h2 className="text-xl font-semibold mb-6">تفاصيل سياسة الشحن</h2>
                  
                  <div className="space-y-6 text-muted-foreground">
                    <div>
                      <h3 className="font-medium text-foreground mb-2">رسوم الشحن</h3>
                      <p>
                        رسوم الشحن الداخلي 25 ر.س لجميع المحافظات السورية. الشحن مجاني للطلبات 
                        التي تتجاوز قيمتها 200 ر.س. بالنسبة للشحن الدولي، تختلف الرسوم حسب 
                        الدولة والوزن وتظهر عند إتمام الطلب.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground mb-2">مدة التوصيل</h3>
                      <p>
                        الشحن الداخلي: 2-5 أيام عمل حسب المنطقة. الشحن الدولي: 7-14 يوم عمل 
                        حسب الدولة. قد تتأخر الشحنات في المواسم والأعياد.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground mb-2">تتبع الشحنة</h3>
                      <p>
                        بمجرد شحن طلبك، ستتلقى رسالة تحتوي على رقم التتبع. يمكنك متابعة 
                        حالة شحنتك من خلال حسابك أو عبر موقع شركة الشحن.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground mb-2">ملاحظات هامة</h3>
                      <ul className="list-disc list-inside space-y-1">
                        <li>يرجى التأكد من صحة العنوان ورقم الهاتف</li>
                        <li>استلام الشحنة يكون للشخص المسجل أو من ينوب عنه</li>
                        <li>يرجى فحص الطرد قبل الاستلام والتأكد من سلامته</li>
                        <li>في حال وجود أي مشكلة، تواصل معنا فوراً</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </StoreProvider>
  )
}
