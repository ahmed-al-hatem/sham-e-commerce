import { Product, Category, Review } from './types'

export const categories: Category[] = [
  {
    id: '1',
    name: 'العناية بالبشرة',
    nameEn: 'Skincare',
    slug: 'skincare',
    description: 'منتجات طبيعية للعناية بالبشرة',
    image: '/images/categories/skincare.jpg',
    productCount: 24
  },
  {
    id: '2',
    name: 'العناية بالشعر',
    nameEn: 'Haircare',
    slug: 'haircare',
    description: 'زيوت ومنتجات طبيعية للشعر',
    image: '/images/categories/haircare.jpg',
    productCount: 18
  },
  {
    id: '3',
    name: 'العناية بالجسم',
    nameEn: 'Bodycare',
    slug: 'bodycare',
    description: 'منتجات العناية بالجسم الطبيعية',
    image: '/images/categories/bodycare.jpg',
    productCount: 15
  },
  {
    id: '4',
    name: 'زيوت طبيعية',
    nameEn: 'Natural Oils',
    slug: 'oils',
    description: 'زيوت طبيعية 100% نقية',
    image: '/images/categories/oils.jpg',
    productCount: 32
  },
  {
    id: '5',
    name: 'خلطات عشبية',
    nameEn: 'Herbal Blends',
    slug: 'herbal',
    description: 'خلطات عشبية تقليدية فعالة',
    image: '/images/categories/herbal.jpg',
    productCount: 20
  },
  {
    id: '6',
    name: 'مكملات طبيعية',
    nameEn: 'Supplements',
    slug: 'supplements',
    description: 'مكملات غذائية طبيعية',
    image: '/images/categories/supplements.jpg',
    productCount: 14
  }
]

export const products: Product[] = [
  {
    id: '1',
    name: 'زيت إكليل الجبل الطبيعي',
    nameEn: 'Rosemary Natural Oil',
    description: 'زيت طبيعي 100% يساعد على تقوية الشعر وتحفيز نموه بشكل صحي وآمن. مستخلص من أجود أنواع إكليل الجبل العضوي.',
    price: 45,
    originalPrice: 60,
    images: [
      '/images/products/rosemary-oil.jpg',
      '/images/categories/oils.jpg',
      '/images/categories/haircare.jpg'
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
      { id: 'v3', name: '200ml', price: 80, inStock: true }
    ]
  },
  {
    id: '2',
    name: 'سيروم فيتامين سي للوجه',
    nameEn: 'Vitamin C Face Serum',
    description: 'سيروم غني بفيتامين سي الطبيعي لتفتيح البشرة ومحاربة علامات التقدم بالعمر. يمنح البشرة نضارة وإشراقة طبيعية.',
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
    weight: '30ml'
  },
  {
    id: '3',
    name: 'زيت الأرغان المغربي',
    nameEn: 'Moroccan Argan Oil',
    description: 'زيت الأرغان الأصلي من المغرب، مثالي للشعر والبشرة. غني بالأحماض الدهنية ومضادات الأكسدة.',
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
    weight: '50ml'
  },
  {
    id: '4',
    name: 'خلطة الأعشاب للتنحيف',
    nameEn: 'Slimming Herbal Blend',
    description: 'خلطة عشبية طبيعية تساعد على حرق الدهون وتنظيم الهضم. مكونات طبيعية 100% بدون إضافات.',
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
    weight: '150g'
  },
  {
    id: '5',
    name: 'كريم اليدين بزبدة الشيا',
    nameEn: 'Shea Butter Hand Cream',
    description: 'كريم مرطب غني بزبدة الشيا الطبيعية لترطيب وتنعيم اليدين. يحمي من الجفاف طوال اليوم.',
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
    weight: '75ml'
  },
  {
    id: '6',
    name: 'كبسولات الكولاجين البحري',
    nameEn: 'Marine Collagen Capsules',
    description: 'مكمل غذائي من الكولاجين البحري لدعم صحة البشرة والمفاصل. سهل الامتصاص وعالي الجودة.',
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
    weight: '60 كبسولة'
  },
  {
    id: '7',
    name: 'ماسك الطين المغربي',
    nameEn: 'Moroccan Clay Mask',
    description: 'ماسك طبيعي من الطين المغربي الأصلي لتنظيف البشرة بعمق وتنقية المسام.',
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
    weight: '200g'
  },
  {
    id: '8',
    name: 'زيت جوز الهند العضوي',
    nameEn: 'Organic Coconut Oil',
    description: 'زيت جوز الهند العضوي البكر الممتاز، متعدد الاستخدامات للشعر والبشرة والطبخ.',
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
    weight: '250ml'
  }
]

export const reviews: Review[] = [
  {
    id: '1',
    userName: 'سارة أحمد',
    rating: 5,
    comment: 'منتج رائع جداً! لاحظت فرق كبير في شعري بعد أسبوعين من الاستخدام. أنصح به بشدة.',
    date: '2024-01-15',
    verified: true
  },
  {
    id: '2',
    userName: 'محمد خالد',
    rating: 5,
    comment: 'جودة ممتازة وشحن سريع. المنتجات طبيعية فعلاً وأسعارها مناسبة.',
    date: '2024-01-10',
    verified: true
  },
  {
    id: '3',
    userName: 'لينا محمود',
    rating: 4,
    comment: 'سيروم فيتامين سي ممتاز، بشرتي صارت أكثر إشراقاً. التغليف أنيق جداً.',
    date: '2024-01-08',
    verified: true
  },
  {
    id: '4',
    userName: 'أحمد علي',
    rating: 5,
    comment: 'أفضل متجر للمنتجات الطبيعية! خدمة العملاء ممتازة والمنتجات أصلية.',
    date: '2024-01-05',
    verified: true
  }
]

export const trustBadges = [
  {
    icon: 'leaf',
    title: 'منتجات طبيعية 100%',
    description: 'جميع منتجاتنا طبيعية وآمنة'
  },
  {
    icon: 'truck',
    title: 'شحن سريع',
    description: 'توصيل لجميع الدول العربية'
  },
  {
    icon: 'refresh',
    title: 'استرجاع سهل',
    description: 'استرجاع خلال 7 أيام'
  },
  {
    icon: 'shield',
    title: 'دفع آمن',
    description: 'طرق دفع متعددة وآمنة'
  }
]
