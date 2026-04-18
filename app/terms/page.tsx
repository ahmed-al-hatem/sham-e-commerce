import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export const metadata = {
  title: 'الشروط والأحكام | شام',
  description: 'شروط وأحكام استخدام متجر شام للمنتجات الطبيعية',
}

const sections = [
  {
    title: 'قبول الشروط',
    content:
      'باستخدامك لموقع متجر شام، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى التوقف عن استخدام الموقع.',
  },
  {
    title: 'المنتجات والأسعار',
    content:
      'نحرص على دقة المعلومات المعروضة على الموقع، غير أننا لا نضمن خلوها من الأخطاء. نحتفظ بحق تعديل الأسعار أو التوقف عن بيع أي منتج في أي وقت دون سابق إنذار.',
  },
  {
    title: 'الطلبات والشراء',
    content:
      'يُعدّ استلامنا لطلبك قبولاً مبدئياً له. يصبح الطلب ملزماً بعد تأكيدنا له عبر البريد الإلكتروني أو الهاتف. نحتفظ بحق رفض أي طلب لأسباب مشروعة.',
  },
  {
    title: 'الشحن والتسليم',
    content:
      'نسعى لتسليم الطلبات في المواعيد المحددة، لكننا لسنا مسؤولين عن التأخيرات الناجمة عن ظروف خارجة عن إرادتنا. تبدأ مدة الشحن من تاريخ تأكيد الطلب وسداد ثمنه.',
  },
  {
    title: 'الإرجاع والاستبدال',
    content:
      'يمكن إرجاع المنتجات خلال 7 أيام من تاريخ الاستلام بشرط أن تكون في حالتها الأصلية وغير مستخدمة. لا يُقبل إرجاع منتجات العناية الشخصية المفتوحة لأسباب صحية.',
  },
  {
    title: 'الملكية الفكرية',
    content:
      'جميع محتويات الموقع من نصوص وصور وتصاميم وعلامات تجارية هي ملك لمتجر شام أو مرخصة له. لا يجوز نسخ أي محتوى أو استخدامه لأغراض تجارية دون إذن كتابي مسبق.',
  },
  {
    title: 'تحديد المسؤولية',
    content:
      'لن يكون متجر شام مسؤولاً عن أي أضرار غير مباشرة أو عرضية ناجمة عن استخدام منتجاتنا أو خدماتنا. يُنصح باستشارة طبيب أو متخصص قبل استخدام أي منتج طبيعي في حالات الحمل أو الأمراض الخاصة.',
  },
  {
    title: 'القانون المعمول به',
    content:
      'تخضع هذه الشروط لقوانين سوريا. أي نزاع ينشأ عن استخدام الموقع يُحاول حله ودياً، وإن تعذر ذلك يُحال إلى الجهات القضائية المختصة.',
  },
]

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="mb-10">
              <h1 className="text-3xl font-bold mb-4">الشروط والأحكام</h1>
              <p className="text-muted-foreground">
                آخر تحديث: يناير 2024 | يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا.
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
                للاستفسار عن الشروط والأحكام، يرجى{' '}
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
