# أكاديمية عالم المواهب الرياضية — `mawahibak.com`

موقع تسويقي وتعريفي متكامل متعدد الصفحات (Arabic RTL) لأكاديمية عالم المواهب الرياضية في الرياض، مصمم لتحويل أولياء الأمور إلى التسجيل عبر واتساب خلال أقل من ٣٠ ثانية.

## التقنيات المستخدمة
- **Astro 5** (إخراج ثابت Static + View Transitions API + Content Collections)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Sharp** لتحويل الصور إلى `AVIF` / `WebP` بأحجام متجاوبة، وتوليد صور Open Graph التلقائية للفروع والمقالات
- **@astrojs/sitemap** + خلاصة **RSS** (`/rss.xml`)

## التشغيل والبناء محليًا
```bash
pnpm install
pnpm dev       # خادم التطوير
pnpm build     # بناء النسخة الإنتاجية في dist/
pnpm preview   # معاينة النسخة الإنتاجية
```

## تعديل بيانات الفروع والبرامج والأسعار
- جميع بيانات الفروع (العناوين، الروابط، الجداول الأسبوعية، المرافق، الأرقام)، الباقات والأسعار، والبريد الإلكتروني موجودة في ملف واحد:
  - [`src/data/academy.ts`](src/data/academy.ts)
- تفاصيل البرامج (المهارات، المستويات، تسلسل الحصة، السلامة) موجودة في:
  - [`src/data/programs.ts`](src/data/programs.ts)
- إعدادات التتبع والتحليلات (`GA4`, `Meta Pixel`, `Snap Pixel`, `TikTok Pixel`) في:
  - [`src/data/analytics.ts`](src/data/analytics.ts) — أضف المعرفات فقط وسيعمل تتبع حدث `Lead` تلقائيًا على كل أزرار الواتساب ونموذج التسجيل.

## إضافة مقال جديد للمدونة
1. أنشئ ملف Markdown جديد داخل `src/content/blog/` (مثلاً `my-article.md`).
2. أضف بيانات المقدمة (Frontmatter) المطابقة لـ [`src/content.config.ts`](src/content.config.ts):
   - `title`, `description`, `slug`, `date`, `updated`, `category` (من التصنيفات الستة المعتمدة)، `tags`, `cover`, `coverAlt`, `author`, `readingTime`, `featured`, `relatedPrograms`.
3. عند تشغيل `pnpm build` يتم توليد صفحة المقال، صورة `og:image` الخاصة به، إضافته لـ `sitemap`، وإضافته تلقائيًا لخلاصة `/rss.xml`.

## استبدال الصور الحقيقية والشعار
1. **الشعار (`/assets/logo.png`)**:
   - تم اعتماد الشعار الرسمي للأكاديمية في `public/assets/logo.png` و `assets/logo.png` و `public/favicon.png`.
2. **صور الأكاديمية الحقيقية (`/assets/real`)**:
   - أضف صور فرع طويق في `assets/real/tuwaiq/` وصور فرع القيروان في `assets/real/qairawan/` (انظر `assets/real/README.md`).
   - حدّث المسارات في [`src/data/media.ts`](src/data/media.ts) واضبط `isRealAcademyPhoto: true`.
3. **صور المخزون (`/assets/stock`)**:
   - جميع صور المخزون مرخصة تجاريًا من Pexels وموثقة في `assets/stock/CREDITS.md`.

## النشر على Vercel أو Netlify وربط `mawahibak.com`
### Vercel
1. اربط المستودع بـ Vercel (Framework Preset: **Astro**، Build: `pnpm build`، Output: `dist`).
2. من **Settings → Domains** أضف `mawahibak.com` و `www.mawahibak.com`، ثم حدّث سجلات DNS (`A` إلى `76.76.21.21` و `CNAME` لـ `www` إلى `cname.vercel-dns.com`).

### Netlify
1. اربط المستودع بـ Netlify (Build command: `pnpm build`، Publish directory: `dist`).
2. من **Domain management** أضف `mawahibak.com` واتبع تعليمات DNS الخاصة بـ Netlify.
