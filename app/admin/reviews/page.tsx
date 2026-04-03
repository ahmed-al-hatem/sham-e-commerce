'use client'

import { Star, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { reviews } from '@/lib/data'
import { cn } from '@/lib/utils'

export default function AdminReviewsPage() {
  const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">التقييمات</h1>
        <Badge variant="secondary">{reviews.length} تقييم</Badge>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-card border border-border rounded-2xl p-5 sm:col-span-1 text-center">
          <p className="text-4xl font-bold text-primary mb-1">{avgRating.toFixed(1)}</p>
          <div className="flex justify-center gap-0.5 mb-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn('h-4 w-4', i < Math.round(avgRating) ? 'fill-primary text-primary' : 'text-border')}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">متوسط التقييم</p>
        </div>
        {[5, 4, 3].map((star) => {
          const count = reviews.filter((r) => r.rating === star).length
          const pct = Math.round((count / reviews.length) * 100)
          return (
            <div key={star} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4">
              <div className="flex items-center gap-1 shrink-0">
                <span className="font-bold">{star}</span>
                <Star className="h-4 w-4 fill-primary text-primary" />
              </div>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-sm text-muted-foreground shrink-0">{count}</span>
            </div>
          )
        })}
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold">{review.userName.charAt(0)}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{review.userName}</p>
                    {review.verified && (
                      <span className="flex items-center gap-1 text-xs text-green-600">
                        <CheckCircle className="h-3 w-3" />
                        موثق
                      </span>
                    )}
                  </div>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn('h-3 w-3', i < review.rating ? 'fill-primary text-primary' : 'text-border')}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">{review.date}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
