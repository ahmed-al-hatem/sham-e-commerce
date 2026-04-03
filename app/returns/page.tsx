import { RefreshCcw, Shield, Clock, CheckCircle } from 'lucide-react'
import { StoreProvider } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'سياسة الاسترجاع | شام',
  description: 'تعرف على سياسة الاسترجاع والاستبدال في متجر شام'
}

const returnSteps = [
  {
    step: 1,
    title: 'تواصل معنا',
    description: 'راسلنا عبر واتساب أو البريد الإلكتروني مع رقم الطلب وسبب الإرجاع'
  },
  {
    step: 2,
    title: 'الموافقة',
    description: 'سنراجع طلبك ونرد عليك خلال 24 ساعة بتأكيد الموافقة'
  },
  {
    step: 3,
    title: 'إرسال المنتج',
    description: 'أرسل المنتج في عبوته الأصلية إلى عنواننا'
  },
  {
    step: 4,
    title: 'استرداد المبلغ',
    description: 'بعد استلام المنتج وفحصه، سيتم استرداد المبلغ خلال 5-7 أيام عمل'
  }
]

export default function ReturnsPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="py-12 lg:py-16 bg-secondary">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                سياسة الاسترجاع والاستبدال
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                رضاكم هو هدفنا، لذلك نوفر سياسة استرجاع مرنة وسهلة
              </p>
            </div>
          </section>

          {/* Key points */}
          <section className="py-12 lg:py-16">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-6 mb-12">
                <div className="text-center p-6 bg-card border border-border rounded-2xl">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">7 أيام</h3>
                  <p className="text-sm text-muted-foreground">فترة الإرجاع</p>
                </div>
                <div className="text-center p-6 bg-card border border-border rounded-2xl">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RefreshCcw className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">استبدال مجاني</h3>
                  <p className="text-sm text-muted-foreground">للمنتجات التالفة</p>
                </div>
                <div className="text-center p-6 bg-card border border-border rounded-2xl">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">ضمان الجودة</h3>
                  <p className="text-sm text-muted-foreground">على جميع المنتجات</p>
                </div>
                <div className="text-center p-6 bg-card border border-border rounded-2xl">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">استرداد كامل</h3>
                  <p className="text-sm text-muted-foreground">للمنتجات غير المفتوحة</p>
                </div>
              </div>

              {/* Return steps */}
              <div className="max-w-3xl mx-auto mb-12">
                <h2 className="text-xl font-semibold text-center mb-8">خطوات الإرجاع</h2>
                <div className="space-y-4">
                  {returnSteps.map((item) => (
                    <div 
                      key={item.step}
                      className="flex gap-4 p-4 bg-card border border-border rounded-xl"
                    >
                      <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0 font-bold">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed policy */}
              <div className="max-w-3xl mx-auto">
                <div className="bg-card border border-border rounded-2xl p-6 lg:p-8">
                  <h2 className="text-xl font-semibold mb-6">شروط الاسترجاع</h2>
                  
                  <div className="space-y-6 text-muted-foreground">
                    <div>
                      <h3 className="font-medium text-foreground mb-2">المنتجات القابلة للإرجاع</h3>
                      <ul className="list-disc list-inside space-y-1">
                        <li>المنتجات غير المفتوحة في عبوتها الأصلية</li>
                        <li>المنتجات التالفة أو المعيبة</li>
                        <li>المنتجات المختلفة عن الطلب</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground mb-2">المنتجات غير القابلة للإرجاع</h3>
                      <ul className="list-disc list-inside space-y-1">
                        <li>المنتجات المفتوحة أو المستخدمة (لأسباب صحية)</li>
                        <li>المنتجات بعد انتهاء فترة الإرجاع (7 أيام)</li>
                        <li>منتجات العروض الخاصة (ما لم تكن تالفة)</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground mb-2">استرداد المبلغ</h3>
                      <p>
                        يتم استرداد المبلغ بنفس طريقة الدفع الأصلية خلال 5-7 أيام عمل 
                        بعد استلام المنتج وفحصه. في حال الدفع عند الاستلام، يتم التحويل 
                        لحسابك البنكي.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-foreground mb-2">الاستبدال</h3>
                      <p>
                        يمكنك استبدال المنتج بمنتج آخر بنفس القيمة أو دفع الفرق في حال 
                        اختيار منتج بقيمة أعلى. الاستبدال متاح خلال 7 أيام من الاستلام.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-sm">
                        لأي استفسار حول الإرجاع أو الاستبدال، تواصل معنا عبر واتساب أو 
                        البريد الإلكتروني وسنسعد بمساعدتك.
                      </p>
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
