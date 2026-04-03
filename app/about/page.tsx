import Image from 'next/image'
import Link from 'next/link'
import { Leaf, Heart, Award, Users } from 'lucide-react'
import { StoreProvider } from '@/lib/store-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { TrustBadges } from '@/components/trust-badges'
import { Button } from '@/components/ui/button'

export const metadata = {
  title: 'من نحن | شام',
  description: 'تعرف على قصة شام ورحلتنا في تقديم أفضل المنتجات الطبيعية للعناية بالجمال'
}

const values = [
  {
    icon: Leaf,
    title: 'طبيعي 100%',
    description: 'نلتزم باستخدام مكونات طبيعية نقية فقط في جميع منتجاتنا'
  },
  {
    icon: Heart,
    title: 'صنع بحب',
    description: 'كل منتج يُصنع بعناية فائقة واهتمام بأدق التفاصيل'
  },
  {
    icon: Award,
    title: 'جودة عالية',
    description: 'نختار أجود المواد الخام من مصادر موثوقة حول العالم'
  },
  {
    icon: Users,
    title: 'خدمة متميزة',
    description: 'فريق دعم متخصص لمساعدتك في أي وقت'
  }
]

export default function AboutPage() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="relative py-16 lg:py-24 bg-gradient-to-b from-secondary to-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <span className="inline-block text-primary font-medium mb-4 text-sm tracking-wider">
                  قصتنا
                </span>
                <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
                  نؤمن بقوة الطبيعة في إبراز جمالك
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  بدأت رحلتنا من حب عميق للطبيعة وإيمان راسخ بأن أفضل ما يمكن أن نقدمه لبشرتنا وشعرنا 
                  يأتي من قلب الطبيعة. نحن في شام نجمع بين الموروث العربي العريق والعلم الحديث 
                  لنقدم لك منتجات طبيعية فعالة وآمنة.
                </p>
              </div>
            </div>
          </section>

          {/* Story */}
          <section className="py-16 lg:py-24">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden bg-secondary">
                  <Image
                    src="/images/about-story.jpg"
                    alt="قصة شام"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">
                    من سوريا إلى العالم
                  </h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      انطلقت شام من قلب دمشق، حاملة معها إرثاً عريقاً من الوصفات الطبيعية 
                      التي توارثتها الأجيال. نستلهم من تراثنا الغني ونمزجه بأحدث الأبحاث 
                      العلمية لنقدم منتجات تجمع بين الأصالة والحداثة.
                    </p>
                    <p>
                      نؤمن بأن الجمال الحقيقي يبدأ من الداخل، ولذلك نحرص على اختيار 
                      مكونات طبيعية نقية تغذي بشرتك وشعرك من الجذور. كل منتج في مجموعتنا 
                      يمر بمراحل صارمة من الاختبار والفحص لضمان أعلى معايير الجودة.
                    </p>
                    <p>
                      هدفنا هو أن نكون شريكك الموثوق في رحلة العناية بجمالك الطبيعي، 
                      ونسعى دائماً لتقديم الأفضل لك ولعائلتك.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="py-16 lg:py-24 bg-secondary/50">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  قيمنا
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  نلتزم بمبادئ راسخة تجعل منتجاتنا استثنائية
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value, index) => (
                  <div 
                    key={index}
                    className="bg-card border border-border rounded-2xl p-6 text-center hover-lift"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="py-16 lg:py-24">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                <div>
                  <p className="text-4xl lg:text-5xl font-bold text-primary mb-2">+500</p>
                  <p className="text-muted-foreground">منتج طبيعي</p>
                </div>
                <div>
                  <p className="text-4xl lg:text-5xl font-bold text-primary mb-2">+10K</p>
                  <p className="text-muted-foreground">عميل سعيد</p>
                </div>
                <div>
                  <p className="text-4xl lg:text-5xl font-bold text-primary mb-2">+15</p>
                  <p className="text-muted-foreground">دولة نشحن إليها</p>
                </div>
                <div>
                  <p className="text-4xl lg:text-5xl font-bold text-primary mb-2">4.9</p>
                  <p className="text-muted-foreground">تقييم العملاء</p>
                </div>
              </div>
            </div>
          </section>

          <TrustBadges />

          {/* CTA */}
          <section className="py-16 lg:py-24">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  هل أنت مستعد لتجربة الفرق؟
                </h2>
                <p className="text-muted-foreground mb-8">
                  اكتشف مجموعتنا الواسعة من المنتجات الطبيعية وابدأ رحلتك نحو جمال طبيعي ومستدام
                </p>
                <Link href="/categories">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl">
                    تسوق الآن
                  </Button>
                </Link>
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
