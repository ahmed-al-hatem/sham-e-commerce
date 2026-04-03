import { Leaf, Truck, RefreshCcw, Shield } from 'lucide-react'

const badges = [
  {
    icon: Leaf,
    title: 'منتجات طبيعية 100%',
    description: 'جميع منتجاتنا طبيعية وآمنة'
  },
  {
    icon: Truck,
    title: 'شحن سريع',
    description: 'توصيل لجميع الدول العربية'
  },
  {
    icon: RefreshCcw,
    title: 'استرجاع سهل',
    description: 'استرجاع خلال 7 أيام'
  },
  {
    icon: Shield,
    title: 'دفع آمن',
    description: 'طرق دفع متعددة وآمنة'
  }
]

export function TrustBadges() {
  return (
    <section className="py-12 lg:py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {badges.map((badge, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center p-4 lg:p-6"
            >
              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <badge.icon className="h-7 w-7 lg:h-8 lg:w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1 text-sm lg:text-base">
                {badge.title}
              </h3>
              <p className="text-muted-foreground text-xs lg:text-sm">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
