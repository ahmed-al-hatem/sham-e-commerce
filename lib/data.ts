import { Product, Category, Review } from './types'

export const categories: Category[] = [
  {
    id: '1',
    name: 'العناية بالبشرة',
    nameEn: 'Skincare',
    slug: 'skincare',
    description: 'منتجات طبيعية للعناية بالبشرة',
    image: '/images/categories/skincare.jpg',
    productCount: 24,
  },
  {
    id: '2',
    name: 'العناية بالشعر',
    nameEn: 'Haircare',
    slug: 'haircare',
    description: 'زيوت ومنتجات طبيعية للشعر',
    image: '/images/categories/haircare.jpg',
    productCount: 18,
  },
  {
    id: '3',
    name: 'العناية بالجسم',
    nameEn: 'Bodycare',
    slug: 'bodycare',
    description: 'منتجات العناية بالجسم الطبيعية',
    image: '/images/categories/bodycare.jpg',
    productCount: 15,
  },
  {
    id: '4',
    name: 'زيوت طبيعية',
    nameEn: 'Natural Oils',
    slug: 'oils',
    description: 'زيوت طبيعية 100% نقية',
    image: '/images/categories/oils.jpg',
    productCount: 32,
  },
  {
    id: '5',
    name: 'خلطات عشبية',
    nameEn: 'Herbal Blends',
    slug: 'herbal',
    description: 'خلطات عشبية تقليدية فعالة',
    image: '/images/categories/herbal.jpg',
    productCount: 20,
  },
  {
    id: '6',
    name: 'مكملات طبيعية',
    nameEn: 'Supplements',
    slug: 'supplements',
    description: 'مكملات غذائية طبيعية',
    image: '/images/categories/supplements.jpg',
    productCount: 14,
  },
]

export const products: Product[] = [
  {
    id: '1',
    name: 'زيت إكليل الجبل الطبيعي',
    nameEn: 'Rosemary Natural Oil',
    description:
      'زيت طبيعي 100% يساعد على تقوية الشعر وتحفيز نموه بشكل صحي وآمن. مستخلص من أجود أنواع إكليل الجبل العضوي.',
    price: 45,
    originalPrice: 60,
    images: [
      '/images/products/rosemary-oil.jpg',
      '/images/categories/oils.jpg',
      '/images/categories/haircare.jpg',
    ],
    category: 'زيوت طبيعية',
    categorySlug: 'oils',
    rating: 4.8,
    reviewCount: 156,
    inStock: true,
    isNew: false,
    isBestSeller: true,
    ingredients: ['زيت إكليل الجبل النقي', 'فيتامين E'],
    benefits: ['تقليل تساقط الشعر', 'تغذية فروة الرأس', 'زيادة الكثافة', 'تحفيز نمو الشعر'],
    usage: 'يُدلك على فروة الرأس مرتين أسبوعياً لمدة 10 دقائق ثم يُغسل',
    weight: '100ml',
    variants: [
      { id: 'v1', name: '50ml', price: 25, inStock: true },
      { id: 'v2', name: '100ml', price: 45, inStock: true },
      { id: 'v3', name: '200ml', price: 80, inStock: true },
    ],
  },
  {
    id: '2',
    name: 'سيروم فيتامين سي للوجه',
    nameEn: 'Vitamin C Face Serum',
    description:
      'سيروم غني بفيتامين سي الطبيعي لتفتيح البشرة ومحاربة علامات التقدم بالعمر. يمنح البشرة نضارة وإشراقة طبيعية.',
    price: 75,
    originalPrice: 95,
    images: ['/images/products/vitamin-c-serum.jpg'],
    category: 'العناية بالبشرة',
    categorySlug: 'skincare',
    rating: 4.9,
    reviewCount: 203,
    inStock: true,
    isNew: true,
    isBestSeller: true,
    ingredients: ['فيتامين سي', 'حمض الهيالورونيك', 'فيتامين E', 'خلاصة الألوفيرا'],
    benefits: ['تفتيح البشرة', 'محاربة التجاعيد', 'توحيد لون البشرة', 'ترطيب عميق'],
    usage: 'يُوضع على بشرة نظيفة صباحاً ومساءً',
    weight: '30ml',
  },
  {
    id: '3',
    name: 'زيت الأرغان المغربي',
    nameEn: 'Moroccan Argan Oil',
    description:
      'زيت الأرغان الأصلي من المغرب، مثالي للشعر والبشرة. غني بالأحماض الدهنية ومضادات الأكسدة.',
    price: 85,
    images: ['/images/products/argan-oil.jpg'],
    category: 'زيوت طبيعية',
    categorySlug: 'oils',
    rating: 4.7,
    reviewCount: 189,
    inStock: true,
    isBestSeller: true,
    ingredients: ['زيت الأرغان النقي 100%'],
    benefits: ['ترطيب الشعر', 'تنعيم البشرة', 'مقاومة التجاعيد', 'حماية من الحرارة'],
    usage: 'يُستخدم للشعر أو البشرة حسب الحاجة',
    weight: '50ml',
  },
  {
    id: '4',
    name: 'خلطة الأعشاب للتنحيف',
    nameEn: 'Slimming Herbal Blend',
    description:
      'خلطة عشبية طبيعية تساعد على حرق الدهون وتنظيم الهضم. مكونات طبيعية 100% بدون إضافات.',
    price: 55,
    originalPrice: 70,
    images: ['/images/products/slimming-herbs.jpg'],
    category: 'خلطات عشبية',
    categorySlug: 'herbal',
    rating: 4.5,
    reviewCount: 98,
    inStock: true,
    isNew: true,
    ingredients: ['الشاي الأخضر', 'الزنجبيل', 'القرفة', 'الكمون', 'الليمون المجفف'],
    benefits: ['تسريع الأيض', 'حرق الدهون', 'تنظيم الهضم', 'إزالة السموم'],
    usage: 'ملعقة صغيرة مع كوب ماء ساخن مرتين يومياً',
    weight: '150g',
  },
  {
    id: '5',
    name: 'كريم اليدين بزبدة الشيا',
    nameEn: 'Shea Butter Hand Cream',
    description:
      'كريم مرطب غني بزبدة الشيا الطبيعية لترطيب وتنعيم اليدين. يحمي من الجفاف طوال اليوم.',
    price: 35,
    images: ['/images/products/hand-cream.jpg'],
    category: 'العناية بالجسم',
    categorySlug: 'bodycare',
    rating: 4.6,
    reviewCount: 67,
    inStock: true,
    ingredients: ['زبدة الشيا', 'زيت اللوز', 'فيتامين E', 'خلاصة البابونج'],
    benefits: ['ترطيب عميق', 'تنعيم اليدين', 'حماية من الجفاف', 'رائحة لطيفة'],
    usage: 'يُستخدم عند الحاجة',
    weight: '75ml',
  },
  {
    id: '6',
    name: 'كبسولات الكولاجين البحري',
    nameEn: 'Marine Collagen Capsules',
    description:
      'مكمل غذائي من الكولاجين البحري لدعم صحة البشرة والمفاصل. سهل الامتصاص وعالي الجودة.',
    price: 120,
    originalPrice: 150,
    images: ['/images/products/collagen.jpg'],
    category: 'مكملات طبيعية',
    categorySlug: 'supplements',
    rating: 4.8,
    reviewCount: 134,
    inStock: true,
    isBestSeller: true,
    ingredients: ['كولاجين بحري', 'فيتامين سي', 'حمض الهيالورونيك'],
    benefits: ['تحسين مرونة البشرة', 'دعم صحة المفاصل', 'تقوية الأظافر', 'نضارة البشرة'],
    usage: 'كبسولتان يومياً مع الماء',
    weight: '60 كبسولة',
  },
  {
    id: '7',
    name: 'ماسك الطين المغربي',
    nameEn: 'Moroccan Clay Mask',
    description:
      'ماسك طبيعي من الطين المغربي الأصلي لتنظيف البشرة بعمق وتنقية المسام.',
    price: 40,
    images: ['/images/products/clay-mask.jpg'],
    category: 'العناية بالبشرة',
    categorySlug: 'skincare',
    rating: 4.7,
    reviewCount: 89,
    inStock: true,
    isNew: true,
    ingredients: ['طين الغاسول المغربي', 'ماء الورد', 'زيت الأرغان'],
    benefits: ['تنظيف عميق', 'تنقية المسام', 'إزالة الشوائب', 'نعومة البشرة'],
    usage: 'يُوضع على الوجه لمدة 15 دقيقة ثم يُغسل بالماء الدافئ',
    weight: '200g',
  },
  {
    id: '8',
    name: 'زيت جوز الهند العضوي',
    nameEn: 'Organic Coconut Oil',
    description:
      'زيت جوز الهند العضوي البكر الممتاز، متعدد الاستخدامات للشعر والبشرة والطبخ.',
    price: 50,
    images: ['/images/products/coconut-oil.jpg'],
    category: 'زيوت طبيعية',
    categorySlug: 'oils',
    rating: 4.9,
    reviewCount: 245,
    inStock: true,
    isBestSeller: true,
    ingredients: ['زيت جوز الهند البكر 100%'],
    benefits: ['ترطيب الشعر والبشرة', 'مضاد للبكتيريا', 'تغذية عميقة', 'استخدامات متعددة'],
    usage: 'يُستخدم حسب الحاجة',
    weight: '250ml',
  },
  {
    id: '9',
    name: 'غسول الوجه بالعسل والكركم',
    nameEn: 'Honey & Turmeric Face Wash',
    description:
      'غسول لطيف للوجه يجمع بين فوائد العسل الطبيعي والكركم لتنظيف البشرة وتوحيد لونها.',
    price: 48,
    originalPrice: 58,
    images: ['/images/categories/skincare.jpg'],
    category: 'العناية بالبشرة',
    categorySlug: 'skincare',
    rating: 4.6,
    reviewCount: 74,
    inStock: true,
    isNew: true,
    ingredients: ['عسل طبيعي', 'الكركم', 'الألوفيرا', 'ماء الورد'],
    benefits: ['تنظيف لطيف', 'توحيد البشرة', 'مضاد للبكتيريا', 'ترطيب'],
    usage: 'يُستخدم مرتين يومياً على بشرة مبللة',
    weight: '150ml',
  },
  {
    id: '10',
    name: 'زيت بذور الحبة السوداء',
    nameEn: 'Black Seed Oil',
    description:
      'زيت الحبة السوداء الأصلي، المعروف بخصائصه الشفائية المتعددة وفوائده الصحية الاستثنائية.',
    price: 65,
    images: ['/images/categories/oils.jpg'],
    category: 'زيوت طبيعية',
    categorySlug: 'oils',
    rating: 4.8,
    reviewCount: 312,
    inStock: true,
    isBestSeller: true,
    ingredients: ['زيت الحبة السوداء النقي 100%'],
    benefits: ['تعزيز المناعة', 'خصائص مضادة للالتهاب', 'تغذية البشرة', 'تحسين جودة الشعر'],
    usage: 'ملعقة صغيرة يومياً أو يُستخدم موضعياً',
    weight: '125ml',
    variants: [
      { id: 'bso-1', name: '60ml', price: 38, inStock: true },
      { id: 'bso-2', name: '125ml', price: 65, inStock: true },
      { id: 'bso-3', name: '250ml', price: 115, inStock: false },
    ],
  },
  {
    id: '11',
    name: 'بلسم شعر بزيت الزيتون',
    nameEn: 'Olive Oil Hair Conditioner',
    description:
      'بلسم مكثف بزيت الزيتون البكر الممتاز يرطب الشعر الجاف ويمنحه نعومة ولمعاناً استثنائياً.',
    price: 42,
    images: ['/images/categories/haircare.jpg'],
    category: 'العناية بالشعر',
    categorySlug: 'haircare',
    rating: 4.5,
    reviewCount: 55,
    inStock: true,
    ingredients: ['زيت الزيتون البكر', 'زيت الأرغان', 'بروتين الكيراتين'],
    benefits: ['ترطيب عميق', 'تقليل التقصف', 'لمعان طبيعي', 'تقوية الشعر'],
    usage: 'يُوزع على الشعر المبلل ويترك 5 دقائق قبل الشطف',
    weight: '200ml',
  },
  {
    id: '12',
    name: 'مقشر الجسم بالملح والمغنيسيوم',
    nameEn: 'Salt & Magnesium Body Scrub',
    description:
      'مقشر فاخر للجسم يجمع بين الملح البحري والمغنيسيوم الطبيعي لتجديد البشرة وتنشيطها.',
    price: 58,
    originalPrice: 72,
    images: ['/images/categories/bodycare.jpg'],
    category: 'العناية بالجسم',
    categorySlug: 'bodycare',
    rating: 4.7,
    reviewCount: 88,
    inStock: true,
    ingredients: ['ملح البحر الميت', 'مغنيسيوم طبيعي', 'زيت جوز الهند', 'لافندر'],
    benefits: ['تقشير لطيف', 'تنعيم البشرة', 'استرخاء العضلات', 'ترطيب'],
    usage: 'يُستخدم في الحمام مرة إلى مرتين أسبوعياً',
    weight: '300g',
  },
]

export const reviews: Review[] = [
  {
    id: '1',
    userName: 'سارة أحمد',
    rating: 5,
    comment:
      'منتج رائع جداً! لاحظت فرق كبير في شعري بعد أسبوعين من الاستخدام. أنصح به بشدة.',
    date: '2024-01-15',
    verified: true,
  },
  {
    id: '2',
    userName: 'محمد خالد',
    rating: 5,
    comment: 'جودة ممتازة وشحن سريع. المنتجات طبيعية فعلاً وأسعارها مناسبة.',
    date: '2024-01-10',
    verified: true,
  },
  {
    id: '3',
    userName: 'لينا محمود',
    rating: 4,
    comment: 'سيروم فيتامين سي ممتاز، بشرتي صارت أكثر إشراقاً. التغليف أنيق جداً.',
    date: '2024-01-08',
    verified: true,
  },
  {
    id: '4',
    userName: 'أحمد علي',
    rating: 5,
    comment: 'أفضل متجر للمنتجات الطبيعية! خدمة العملاء ممتازة والمنتجات أصلية.',
    date: '2024-01-05',
    verified: true,
  },
  {
    id: '5',
    userName: 'ريم يوسف',
    rating: 5,
    comment: 'زيت الأرغان رائع، شعري أصبح أكثر نعومة ولمعاناً. سأكرر الشراء بالتأكيد.',
    date: '2024-01-02',
    verified: true,
  },
  {
    id: '6',
    userName: 'خالد إبراهيم',
    rating: 4,
    comment: 'منتجات ذات جودة عالية. التوصيل كان سريعاً والتغليف ممتاز.',
    date: '2023-12-28',
    verified: true,
  },
]

export const trustBadges = [
  {
    icon: 'leaf',
    title: 'منتجات طبيعية 100%',
    description: 'جميع منتجاتنا طبيعية وآمنة',
  },
  {
    icon: 'truck',
    title: 'شحن سريع',
    description: 'توصيل لجميع الدول العربية',
  },
  {
    icon: 'refresh',
    title: 'استرجاع سهل',
    description: 'استرجاع خلال 7 أيام',
  },
  {
    icon: 'shield',
    title: 'دفع آمن',
    description: 'طرق دفع متعددة وآمنة',
  },
]

// ============================================================
// SEARCH HELPER
// ============================================================

export function searchProducts(query: string): Product[] {
  if (!query.trim()) return []
  const q = query.trim().toLowerCase()
  return products.filter((p) => {
    const haystack = [
      p.name,
      p.nameEn ?? '',
      p.description,
      p.category,
      ...(p.ingredients ?? []),
      ...(p.benefits ?? []),
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}

// ============================================================
// COUPON HELPERS
// ============================================================

export interface Coupon {
  code: string
  discountPercent: number
  minOrderAmount: number
  labelAr: string
}

export const coupons: Coupon[] = [
  { code: 'SHAM10', discountPercent: 10, minOrderAmount: 0, labelAr: 'خصم 10%' },
  { code: 'SHAM20', discountPercent: 20, minOrderAmount: 150, labelAr: 'خصم 20% (الحد الأدنى 150 ر.س)' },
  { code: 'WELCOME', discountPercent: 15, minOrderAmount: 0, labelAr: 'خصم ترحيبي 15%' },
]

export function validateCoupon(
  code: string,
  subtotal: number
): { valid: boolean; coupon?: Coupon; errorAr?: string } {
  const coupon = coupons.find((c) => c.code === code.trim().toUpperCase())
  if (!coupon) return { valid: false, errorAr: 'كود الخصم غير صحيح' }
  if (subtotal < coupon.minOrderAmount) {
    return {
      valid: false,
      errorAr: `الحد الأدنى للطلب ${coupon.minOrderAmount} ر.س لتطبيق هذا الكود`,
    }
  }
  return { valid: true, coupon }
}

// ============================================================
// SHIPPING HELPERS
// ============================================================

export const FREE_SHIPPING_THRESHOLD = 200 // SAR

export function calcShipping(subtotalSAR: number): number {
  return subtotalSAR >= FREE_SHIPPING_THRESHOLD ? 0 : 25
}

export function calcOrderTotal(
  subtotalSAR: number,
  couponPercent = 0
): { subtotal: number; discount: number; shipping: number; total: number } {
  const discount = Math.round((subtotalSAR * couponPercent) / 100)
  const afterDiscount = subtotalSAR - discount
  const shipping = calcShipping(afterDiscount)
  return {
    subtotal: subtotalSAR,
    discount,
    shipping,
    total: afterDiscount + shipping,
  }
}
