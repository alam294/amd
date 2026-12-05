import type { ImageMetadata } from 'astro';

// Stock mood images (automatically optimized to WebP/AVIF + srcset by Astro Picture)
// Priority order per brand guidelines:
// 1. Place real academy photos in /assets/real/<branch>/ and swap imports here.
// 2. Until then, curated culturally-appropriate Pexels stock images provide visual mood.
import swimLesson from '../../assets/stock/swim-lesson.jpg';
import swimmingAction from '../../assets/stock/swimming-2.jpg';
import poolClean from '../../assets/stock/pool-clean.jpg';
import karateClass from '../../assets/stock/karate-1.jpg';
import karateBelt from '../../assets/stock/karate-2.jpg';
import karateMat from '../../assets/stock/karate-3.jpg';
import footballKids from '../../assets/stock/football-2.jpg';
import footballTurf from '../../assets/stock/football-team.jpg';
import footballGrass from '../../assets/stock/football-grass.jpg';
import gymKids from '../../assets/stock/gym-kids-2.jpg';
import fitnessKids from '../../assets/stock/fitness-1.jpg';
import sportsHall from '../../assets/stock/sports-hall.jpg';

export interface MediaAsset {
  src: ImageMetadata;
  alt: string;
  isRealAcademyPhoto: boolean;
}

export const PROGRAM_MEDIA: Record<string, MediaAsset> = {
  swimming: {
    src: swimLesson,
    alt: 'تدريب سباحة آمن للأطفال بإشراف متخصص في مسبح مجهز',
    isRealAcademyPhoto: false,
  },
  karate: {
    src: karateClass,
    alt: 'تعلّم أساسيات الكاراتيه والانضباط الرياضي للأطفال',
    isRealAcademyPhoto: false,
  },
  football: {
    src: footballKids,
    alt: 'نشاط كرة القدم وتنمية روح الفريق للأطفال على العشب الأخضر',
    isRealAcademyPhoto: false,
  },
  gymnastics: {
    src: gymKids,
    alt: 'تمارين المرونة والتوازن في برنامج الجمباز للأطفال',
    isRealAcademyPhoto: false,
  },
  fitness: {
    src: fitnessKids,
    alt: 'حصص اللياقة البدنية والحركة النشطة للأطفال',
    isRealAcademyPhoto: false,
  },
  more: {
    src: sportsHall,
    alt: 'صالة رياضية مجهزة للأنشطة المتنوعة والفعاليات الموسمية',
    isRealAcademyPhoto: false,
  },
};

export const HERO_ORBIT_MEDIA = {
  swimming: { src: swimmingAction, label: 'السباحة', slug: 'swimming' },
  karate: { src: karateClass, label: 'الكاراتيه', slug: 'karate' },
  football: { src: footballTurf, label: 'كرة القدم', slug: 'football' },
  gymnastics: { src: gymKids, label: 'الجمباز', slug: 'gymnastics' },
} as const;

export const WOMENS_PROGRAM_MEDIA: MediaAsset = {
  src: swimLesson,
  alt: 'برنامج المدربات: سباحة بنات وسيدات بإشراف نسائي متخصص',
  isRealAcademyPhoto: false,
};

export const BRANCH_MEDIA: Record<'tuwaiq' | 'qairawan', MediaAsset> = {
  tuwaiq: {
    src: footballTurf,
    alt: 'تجهيزات ملاعب ومرافق رياضية — نموذج توضيحي لحين إضافة صور فرع طويق الحقيقية',
    isRealAcademyPhoto: false,
  },
  qairawan: {
    src: poolClean,
    alt: 'تجهيزات مسبح تدريبي — نموذج توضيحي لحين إضافة صور فرع القيروان الحقيقية',
    isRealAcademyPhoto: false,
  },
};

export const FACILITY_MEDIA: Record<'pool' | 'pitch' | 'hall' | 'karate' | 'play', MediaAsset> = {
  pool: {
    src: poolClean,
    alt: 'مسبح تدريبي داخلي بخطوط مسارات منظمة',
    isRealAcademyPhoto: false,
  },
  pitch: {
    src: footballTurf,
    alt: 'ملعب كرة قدم عشبي بأقماع وكرات تدريب',
    isRealAcademyPhoto: false,
  },
  hall: {
    src: sportsHall,
    alt: 'صالة داخلية واسعة مهيأة للجمباز واللياقة',
    isRealAcademyPhoto: false,
  },
  karate: {
    src: karateMat,
    alt: 'مساحة وبساط تدريبي مخصص لحصص الكاراتيه',
    isRealAcademyPhoto: false,
  },
  play: {
    src: footballGrass,
    alt: 'مساحات مفتوحة ومناطق مخصصة لاستقبال الأطفال',
    isRealAcademyPhoto: false,
  },
};

export const BLOG_COVERS: Record<string, MediaAsset> = {
  swimming: {
    src: swimmingAction,
    alt: 'طفل يسبح بمتعة وثقة في مسبح تعليمي',
    isRealAcademyPhoto: false,
  },
  karate: {
    src: karateClass,
    alt: 'مجموعة أطفال يتدربون على الكاراتيه بزيهم الرسمي',
    isRealAcademyPhoto: false,
  },
  choosing: {
    src: footballKids,
    alt: 'أطفال يمارسون رياضة جماعية في الهواء الطلق',
    isRealAcademyPhoto: false,
  },
  womensSwim: {
    src: swimLesson,
    alt: 'مدربة سباحة تعلم طفلة السباحة الآمنة بالمسبح',
    isRealAcademyPhoto: false,
  },
  gymnastics: {
    src: gymKids,
    alt: 'تمرين مرونة وتوازن على سلالم الجمباز الداخلية',
    isRealAcademyPhoto: false,
  },
  firstSession: {
    src: karateBelt,
    alt: 'طفلة تستعد لربط حزام الكاراتيه قبل أول حصة',
    isRealAcademyPhoto: false,
  },
};

export interface GalleryItem {
  id: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
  category: string;
  sportSlug: string;
  branchId: 'tuwaiq' | 'qairawan' | 'both';
  isRealAcademyPhoto: boolean;
  aspect: 'landscape' | 'portrait' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-pool',
    src: poolClean,
    alt: 'مسارات مسبح تدريبي داخلي مجهز',
    caption: 'تجهيزات المسبح التدريبي (صورة تعبيرية للمرفق — بانتظار صور /assets/real)',
    category: 'السباحة',
    sportSlug: 'swimming',
    branchId: 'qairawan',
    isRealAcademyPhoto: false,
    aspect: 'landscape',
  },
  {
    id: 'g-karate-belt',
    src: karateBelt,
    alt: 'استعداد طفلة لربط حزام الكاراتيه قبل التمرين',
    caption: 'الاستعداد والانضباط في الكاراتيه (صورة تعبيرية — بانتظار صور /assets/real)',
    category: 'الكاراتيه',
    sportSlug: 'karate',
    branchId: 'both',
    isRealAcademyPhoto: false,
    aspect: 'portrait',
  },
  {
    id: 'g-turf',
    src: footballTurf,
    alt: 'كرات قدم وأقماع تدريب على أرضية خضراء',
    caption: 'تجهيزات ملعب كرة القدم (صورة تعبيرية للمرفق — بانتظار صور /assets/real)',
    category: 'كرة القدم',
    sportSlug: 'football',
    branchId: 'tuwaiq',
    isRealAcademyPhoto: false,
    aspect: 'landscape',
  },
  {
    id: 'g-gym',
    src: gymKids,
    alt: 'تمرين مرونة وتوازن على سلالم وحلقات الجمباز',
    caption: 'تمارين المرونة والتوازن (صورة تعبيرية — بانتظار صور /assets/real)',
    category: 'الجمباز',
    sportSlug: 'gymnastics',
    branchId: 'tuwaiq',
    isRealAcademyPhoto: false,
    aspect: 'portrait',
  },
  {
    id: 'g-karate-mat',
    src: karateMat,
    alt: 'طفل يرتدي بدلة الكاراتيه على بساط التدريب',
    caption: 'بساط الكاراتيه الآمن (صورة تعبيرية — بانتظار صور /assets/real)',
    category: 'الكاراتيه',
    sportSlug: 'karate',
    branchId: 'qairawan',
    isRealAcademyPhoto: false,
    aspect: 'landscape',
  },
  {
    id: 'g-hall',
    src: sportsHall,
    alt: 'صالة تدريب داخلية واسعة بإضاءة طبيعية',
    caption: 'صالة اللياقة والأنشطة الداخلية (صورة تعبيرية — بانتظار صور /assets/real)',
    category: 'اللياقة والمرافق',
    sportSlug: 'fitness',
    branchId: 'both',
    isRealAcademyPhoto: false,
    aspect: 'portrait',
  },
];
