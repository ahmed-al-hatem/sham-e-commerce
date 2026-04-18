import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata = {
  title: 'سياسة الخصوصية | شام',
  description: 'سياسة الخصوصية وحماية البيانات لمتجر شام',
}

const sections = [
  {
    title: 'المعلومات التي نجمعها',
    content:
      'نجمع المعلومات التي تقدمها لنا مباشرة عند إنشاء حساب أو تقديم طلب، مثل الاسم والبريد الإلكتروني ورقم الهاتف وعنوان الشحن. كما نجمع معلومات تقنية مثل عنوان IP ونوع المتصفح لتحسين تجربتك.',
  },
  {
    title: 'كيف نستخدم معلوماتك',
    content:
      'نستخدم معلوماتك لمعالجة طلباتك وتوصيلها، والتواصل معك بشأن طلباتك وعروضنا، وتحسين خدماتنا، والامتثال للالتزامات القانونية. لن نبيع أو نشارك معلوماتك الشخصية مع أطراف ثالثة لأغراض تسويقية.',
  },
  {
    title: 'مشاركة المعلومات',
    content:
      'قد نشارك معلوماتك مع شركات الشحن والتوصيل لإتمام طلباتك، ومزودي خدمات الدفع لمعالجة المدفوعات. جميع شركائنا ملتزمون بمعايير صارمة لحماية البيانات.',
  },
  {
    title: 'أمان البيانات',
    content:
      'نتخذ تدابير أمنية تقنية وإدارية مناسبة لحماية معلوماتك من الوصول غير المصرح به أو الإفصاح أو الاستخدام غير الصحيح. تُخزَّن بياناتك على خوادم آمنة.',
  },
  {
    title: 'ملفات تعريف الارتباط (Cookies)',
    content:
      'نستخدم ملفات تعريف الارتباط لتذكر تفضيلاتك وسلة التسوق وإبقائك مسجلاً دخولاً. يمكنك تعطيل ملفات تعريف الارتباط في إعدادات متصفحك، لكن قد يؤثر ذلك على بعض وظائف الموقع.',
  },
  {
    title: 'حقوقك',
    content:
      'يحق لك الوصول إلى معلوماتك الشخصية وتصحيحها أو حذفها في أي وقت. لممارسة هذه الحقوق، تواصل معنا عبر صفحة التواصل.',
  },
  {
    title: 'التعديلات على السياسة',
    content:
      'قد نحدّث سياسة الخصوصية هذه من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال إشعار بارز على الموقع.',
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="mb-10">
              <h1 className="text-3xl font-bold mb-4">سياسة الخصوصية</h1>
              <p className="text-muted-foreground">
                آخر تحديث: يناير 2024 | نلتزم بحماية خصوصيتك وسرية بياناتك الشخصية.
              </p>
            </div>

            <div className="space-y-8">
              {sections.map((section, i) => (
                <section key={i} className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-lg font-semibold mb-3">
                    {i + 1}. {section.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                </section>
              ))}
            </div>

            <div className="mt-10 p-6 bg-secondary rounded-2xl">
              <p className="text-sm text-muted-foreground">
                للاستفسار عن سياسة الخصوصية، يرجى{' '}
                <Link href="/contact" className="text-primary hover:underline">
                  التواصل معنا
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
