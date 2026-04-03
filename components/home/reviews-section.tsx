import { Star, Quote } from 'lucide-react'
import { reviews } from '@/lib/data'

export function ReviewsSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
            ماذا يقول عملاؤنا
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نفتخر بثقة عملائنا ورضاهم عن منتجاتنا الطبيعية
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div 
              key={review.id}
              className="bg-card border border-border rounded-2xl p-6 hover-lift"
            >
              {/* Quote icon */}
              <Quote className="h-8 w-8 text-primary/20 mb-4" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i}
                    className={`h-4 w-4 ${i < review.rating ? 'fill-primary text-primary' : 'text-muted'}`}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-foreground mb-4 leading-relaxed">
                {review.comment}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-semibold">
                    {review.userName.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">{review.userName}</p>
                  {review.verified && (
                    <p className="text-xs text-muted-foreground">مشتري موثق</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
