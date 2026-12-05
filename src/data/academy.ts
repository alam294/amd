export interface ScheduleRow {
  day: string;
  time: string;
  programs: string;
  group: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  imageKey: 'pool' | 'pitch' | 'hall' | 'karate' | 'play';
}

export interface BranchInfo {
  id: 'tuwaiq' | 'qairawan';
  slug: 'tuwaiq' | 'qairawan';
  name: string;
  shortName: string;
  district: string;
  regionLabel: string;
  address: string;
  directions: string[];
  mapUrl: string;
  embedQuery: string;
  programs: string[];
  programSlugs: string[];
  womensPrograms?: string[];
  hours: string[];
  schedule: ScheduleRow[];
  facilities: FacilityItem[];
  sessionNote: string;
  phoneDisplay: string;
  telHref: string;
  whatsappNumber: string;
  whatsappUrl: string;
  geo: {
    lat: number;
    lng: number;
  };
  pricingNote: string;
  hasPublicPricing: boolean;
}

export interface BlogCategoryMeta {
  slug: string;
  name: string;
  description: string;
}

export const WHATSAPP_PREFILL =
  'السلام عليكم، أبغى أسجل طفلي في أكاديمية عالم المواهب';

export function buildWhatsAppUrl(phone966: string, customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? WHATSAPP_PREFILL);
  return `https://wa.me/${phone966}?text=${text}`;
}

export const ACADEMY = {
  name: 'أكاديمية عالم المواهب الرياضية',
  englishName: 'World of Talents Sports Academy',
  domain: 'mawahibak.com',
  url: 'https://mawahibak.com',
  email: 'alamalmawahibgo@gmail.com',
  tagline: 'كل طفل… بطل قادم',
  heroSubheadline: 'أكاديمية رياضية للأطفال من عمر ٣ سنوات بنين وبنات في الرياض',
  trustChips: ['مدربون متخصصون', 'مسبح خاص للبنات', 'فرعين في الرياض'],
  socials: [
    {
      id: 'instagram',
      label: 'إنستغرام',
      handle: '@mawahibak',
      url: 'https://instagram.com/mawahibak',
    },
    {
      id: 'tiktok',
      label: 'تيك توك',
      handle: '@mawahibak',
      url: 'https://tiktok.com/@mawahibak',
    },
    {
      id: 'youtube',
      label: 'يوتيوب',
      handle: '@mawahibak',
      url: 'https://youtube.com/@mawahibak',
    },
  ],
} as const;

export const BRANCHES: BranchInfo[] = [
  {
    id: 'tuwaiq',
    slug: 'tuwaiq',
    name: 'فرع طويق',
    shortName: 'طويق — غرب الرياض',
    district: 'حي طويق',
    regionLabel: 'غرب الرياض',
    address:
      'غرب الرياض، مخرج 29، شارع بلال بن رباح، نادي مدارس العبير الأهلية خلف هايبر بنده (بوابة القسم الثانوي)',
    directions: [
      'الاتجاه عبر الطريق الدائري الغربي والنزول مع مخرج 29 باتجاه حي طويق.',
      'الدخول إلى شارع بلال بن رباح حتى الوصول إلى هايبر بنده.',
      'الاتجاه خلف هايبر بنده والدخول من بوابة القسم الثانوي لنادي مدارس العبير الأهلية.',
    ],
    mapUrl: 'https://maps.app.goo.gl/Fvv3n9QWZVEzBjbU6',
    embedQuery: 'نادي مدارس العبير الأهلية حي طويق الرياض',
    programs: ['سباحة', 'كاراتيه', 'جمباز', 'كرة قدم', 'لياقة بدنية'],
    programSlugs: ['swimming', 'karate', 'gymnastics', 'football', 'fitness'],
    hours: [
      'الإثنين والأربعاء والخميس: ٤:٠٠ – ٨:٠٠ مساءً',
      'الجمعة والسبت: ٣:٠٠ – ٨:٠٠ مساءً',
    ],
    schedule: [
      { day: 'الإثنين', time: '٤:٠٠ – ٨:٠٠ م', programs: 'سباحة • كاراتيه • جمباز • كرة قدم • لياقة', group: 'بنين وبنات (٣+ سنوات)' },
      { day: 'الأربعاء', time: '٤:٠٠ – ٨:٠٠ م', programs: 'سباحة • كاراتيه • جمباز • كرة قدم • لياقة', group: 'بنين وبنات (٣+ سنوات)' },
      { day: 'الخميس', time: '٤:٠٠ – ٨:٠٠ م', programs: 'سباحة • كاراتيه • جمباز • كرة قدم • لياقة', group: 'بنين وبنات (٣+ سنوات)' },
      { day: 'الجمعة', time: '٣:٠٠ – ٨:٠٠ م', programs: 'سباحة • كاراتيه • جمباز • كرة قدم • لياقة', group: 'بنين وبنات (٣+ سنوات)' },
      { day: 'السبت', time: '٣:٠٠ – ٨:٠٠ م', programs: 'سباحة • كاراتيه • جمباز • كرة قدم • لياقة', group: 'بنين وبنات (٣+ سنوات)' },
    ],
    facilities: [
      { id: 't-pool', title: 'مسبح تدريبي مهيأ', description: 'مجهز لتعليم الأطفال أساسيات السباحة بأمان وإشراف متواصل.', imageKey: 'pool' },
      { id: 't-pitch', title: 'ملعب كرة قدم', description: 'ملعب عشبي مهيأ للتدريبات الجماعية والمهارات الأساسية.', imageKey: 'pitch' },
      { id: 't-hall', title: 'صالة الجمباز واللياقة', description: 'مراتب إسفنجية وأدوات توازن ورشاقة تناسب الأعمار الصغيرة.', imageKey: 'hall' },
      { id: 't-karate', title: 'مساحة الكاراتيه', description: 'بساط تدريبي مخصص لحصص الدفاع عن النفس والانضباط.', imageKey: 'karate' },
      { id: 't-play', title: 'منطقة استقبال وتبديل مجهزة', description: 'غرف تبديل منظمة ومقاعد انتظار مريحة للأهالي.', imageKey: 'play' },
    ],
    sessionNote: 'مدة الحصة ساعة واحدة — تُختار الأيام المناسبة عند التسجيل',
    phoneDisplay: '0510730747',
    telHref: 'tel:+966510730747',
    whatsappNumber: '966510730747',
    whatsappUrl: 'https://wa.me/966510730747',
    geo: {
      lat: 24.58055,
      lng: 46.58405,
    },
    pricingNote: 'تواصل معنا لمعرفة الأسعار',
    hasPublicPricing: false,
  },
  {
    id: 'qairawan',
    slug: 'qairawan',
    name: 'فرع القيروان',
    shortName: 'القيروان — شمال الرياض',
    district: 'حي القيروان',
    regionLabel: 'شمال الرياض',
    address: 'مجمع مدارس المتقدمة، حي القيروان، شمال الرياض',
    directions: [
      'الاتجاه شمال الرياض نحو حي القيروان عبر طريق الملك سلمان أو طريق الأمير محمد بن سلمان.',
      'الدخول إلى مجمع مدارس المتقدمة الأهلية بحي القيروان.',
      'التوجه إلى البوابة الرياضية المخصصة لبرامج الأكاديمية.',
    ],
    mapUrl: 'https://maps.app.goo.gl/KekZBZw3TejjbCo2A',
    embedQuery: 'مدارس المتقدمة الأهلية حي القيروان الرياض',
    programs: ['سباحة', 'كاراتيه', 'كرة قدم', 'لياقة بدنية'],
    programSlugs: ['swimming', 'karate', 'football', 'fitness', 'gymnastics'],
    womensPrograms: ['سباحة بنات', 'سباحة سيدات', 'جمباز'],
    hours: ['الأحد والثلاثاء والخميس: ٤:٠٠ – ٨:٠٠ مساءً'],
    schedule: [
      { day: 'الأحد', time: '٤:٠٠ – ٨:٠٠ م', programs: 'سباحة • كاراتيه • كرة قدم • لياقة + برنامج المدربات', group: 'بنين وبنات + سيدات' },
      { day: 'الثلاثاء', time: '٤:٠٠ – ٨:٠٠ م', programs: 'سباحة • كاراتيه • كرة قدم • لياقة + برنامج المدربات', group: 'بنين وبنات + سيدات' },
      { day: 'الخميس', time: '٤:٠٠ – ٨:٠٠ م', programs: 'سباحة • كاراتيه • كرة قدم • لياقة + برنامج المدربات', group: 'بنين وبنات + سيدات' },
    ],
    facilities: [
      { id: 'q-pool', title: 'مسبح داخلي ومسبح خاص للبنات', description: 'مسابح مجهزة بخصوصية تامة لسباحة الأطفال، البنات، والسيدات.', imageKey: 'pool' },
      { id: 'q-pitch', title: 'ملعب كرة القدم', description: 'أرضية مهيأة لتمارين التحكم بالكرة والتعاون الجماعي.', imageKey: 'pitch' },
      { id: 'q-karate', title: 'صالة الكاراتيه', description: 'أرضيات آمنة لتعليم الوقفات والانضباط الحركي.', imageKey: 'karate' },
      { id: 'q-hall', title: 'قاعة الجمباز النسائية', description: 'مراتب مرنة ومجهزة بالكامل لبرامج البنات بإشراف مدربات.', imageKey: 'hall' },
      { id: 'q-play', title: 'منطقة الانتظار والخدمات', description: 'بيئة منظمة ونظيفة لاستقبال الأمهات وغرف تبديل مريحة.', imageKey: 'play' },
    ],
    sessionNote: '١٢ حصة شهريًا (٣ أيام أسبوعيًا) + برنامج المدربات المتكامل',
    phoneDisplay: '0509989250',
    telHref: 'tel:+966509989250',
    whatsappNumber: '966509989250',
    whatsappUrl: 'https://wa.me/966509989250',
    geo: {
      lat: 24.8552,
      lng: 46.6214,
    },
    pricingNote: 'باقات شهرية شاملة الضريبة تبدأ من ٤٥٠ ريال',
    hasPublicPricing: true,
  },
];

export const BRANCHES_BY_SLUG = new Map(BRANCHES.map((b) => [b.slug, b]));

export const QAIRAWAN_PRICING = [
  {
    id: 'kids-activity',
    title: 'اشتراك النشاط الواحد للأطفال',
    price: '٤٥٠',
    unit: 'ريال / شهر',
    badge: 'الأكثر اختيارًا',
    featured: true,
    details: [
      '١٢ حصة تدريبية شهريًا',
      '٣ أيام أسبوعيًا (الأحد، الثلاثاء، الخميس)',
      'شامل ضريبة القيمة المضافة',
      'مناسب للسباحة، الكاراتيه، كرة القدم، أو اللياقة',
    ],
  },
  {
    id: 'girls-swim-gym',
    title: 'سباحة بنات / جمباز',
    price: '٤٥٠',
    unit: 'ريال',
    badge: 'برنامج المدربات',
    featured: false,
    details: [
      'إشراف نسائي ومدربات متخصصات',
      'بيئة آمنة ومسبح مخصص للبنات',
      'شامل ضريبة القيمة المضافة',
      'تطوير التوازن والمرونة والمهارات المائية',
    ],
  },
  {
    id: 'ladies-swim',
    title: 'سباحة سيدات',
    price: '٧٠٠',
    unit: 'ريال',
    badge: 'للسيدات',
    featured: false,
    details: [
      'حصص بإشراف مدربات معتمدات',
      'خصوصية تامة في مسبح مجهز',
      'شامل ضريبة القيمة المضافة',
      'برامج تعليم وتطوير اللياقة المائية',
    ],
  },
];

export const PRICING_INCLUSIONS = [
  'تقييم مبدئي لمستوى الطفل في أول حصة وتوزيعه على المجموعة المناسبة لعمره.',
  'مدة الحصة ساعة تدريبية كاملة بإشراف مدرب أو مدربة مختصة.',
  'متابعة مستمرة للسلامة داخل المرافق والمسبح طوال وقت الحصة.',
  'التواصل المباشر مع الإدارة عبر واتساب لترتيب المواعيد أو الاستفسار عن التجديد.',
];

export const BLOG_CATEGORIES: BlogCategoryMeta[] = [
  {
    slug: 'swimming',
    name: 'السباحة',
    description: 'أدلة تعليم السباحة للأطفال، كسر الخوف من الماء، ومهارات الأمان المائي.',
  },
  {
    slug: 'karate',
    name: 'الكاراتيه',
    description: 'كيف تنمي فنون الدفاع عن النفس ثقة الطفل وتركيزه وانضباطه.',
  },
  {
    slug: 'football',
    name: 'كرة القدم',
    description: 'نصائح الملاعب، روح الفريق، وبناء المهارات الكروية للناشئين.',
  },
  {
    slug: 'gymnastics-fitness',
    name: 'الجمباز واللياقة',
    description: 'تمارين المرونة والتوازن والحركة الأساسية التي تدعم نمو الطفل.',
  },
  {
    slug: 'parents-tips',
    name: 'نصائح للأهالي',
    description: 'إرشادات عملية للأمهات والآباء لاختيار الرياضة المناسبة وتجهيز الطفل.',
  },
  {
    slug: 'academy-news',
    name: 'أخبار الأكاديمية',
    description: 'مستجدات الفروع في طويق والقيروان، الفعاليات، وبرامج الموسم.',
  },
];

export const BLOG_CATEGORIES_BY_SLUG = new Map(BLOG_CATEGORIES.map((c) => [c.slug, c]));
export const BLOG_CATEGORIES_BY_NAME = new Map(BLOG_CATEGORIES.map((c) => [c.name, c]));
