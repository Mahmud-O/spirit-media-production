# Spirit Media Production — Website (Next.js)

الموقع الرسمي لشركة سبريت للإنتاج الفني — نسخة Next.js ثنائية اللغة (عربي RTL + إنجليزي) مبنية على البروتوتايب المعتمد من العميل.

The official Spirit Media Production website — a bilingual (Arabic RTL + English) Next.js build that reproduces the approved client prototype page for page.

## التشغيل / Run

```bash
npm install
npm run dev        # development → http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

The root URL `/` redirects to `/ar` or `/en` based on the visitor's browser language.

## الصفحات / Pages

| Route | Page |
|---|---|
| `/[lang]` | الرئيسية / Home |
| `/[lang]/about` | من نحن / About |
| `/[lang]/expertise` | خبراتنا / Expertise |
| `/[lang]/work` | أعمالنا / Our Work (الأقسام الثلاثة) |
| `/[lang]/work/<slug>` | صفحة الفيلم / Film detail (e.g. `/en/work/motorino-the-capital`) — الروابط القديمة `?p=<slug>` بتتحوّل تلقائيًا |
| `/[lang]/about-ceo` | الرئيس التنفيذي / CEO |
| `/[lang]/contact` | تواصل / Contact |

## إضافة أو تعديل عمل فني / Editing the portfolio

كل الأعمال (الأفلام، البرامج، الإعلانات) موجودة في ملف واحد:

**`content/work-data.js`** — كل عمل عبارة عن block فيه العنوان بالعربي والإنجليزي، السنة، القسم (`full` / `post` / `support`)، الصور، روابط المشاهدة، الجاليري، الموسيقى التصويرية. الملف مشروح بالكامل من جوه.

بعد أي تعديل شغّل:

```bash
python3 tools/make_bundle.py
```

ده بيحدّث `public/assets/js/spirit-work.js` اللي الصفحة بتقرأ منه. صور الأعمال بتتحط في `public/media/` (بوسترات في `media/posters/`، لقطات في `media/stills/`).

## بنية المشروع / Structure

```
app/[lang]/            الصفحات (routes) باللغتين
app/api/contact/       endpoint فورم التواصل (بديل contact.php)
app/styles/            CSS الأصلي للموقع (home.css, style.css, bridge.css)
components/            Header, Footer, LangLink, ToTop + الصفحات المحوّلة
components/pages/      محتوى كل صفحة (Home, About, Ceo, Expertise, Contact, Work)
content/               work-data.js + site.js + bridge.js (المصادر القابلة للتعديل)
public/assets/         الصور واللوجو و JS
public/media/          بوسترات ولقطات الأعمال
tools/                 سكربتات التوليد (make_bundle.py, gen_placeholders.py)
```

## ملاحظات مهمة / Notes

- **ملفات ناقصة من باكدج العميل**: الفيديوهات (`assets/video/hero-loop.*`, `showreel-*.mp4`) مش موجودة — الصفحة الرئيسية بتعرض البوستر لحد ما الملفات تتزود. كمان بعض اللقطات الكبيرة لبعض الأفلام ناقصة؛ مكانها صور placeholder بشكل الموقع (مولّدة بـ `tools/gen_placeholders.py`) لحد ما العميل يوفرها. أماكنها معروفة من الملاحظات السابقة: برومو غريب الدار، موسيقى بعض الأفلام، اللوجو الـ vector الأصلي، لوجوهات الشركاء، ملف الشوريل.
- **فورم التواصل**: بيت POST على `/api/contact` — بيتحقق من الحقول والحجم ونوع المحتوى وبيرفض الطلبات المتكررة، وبيسجل وصول الطلب فقط من غير نص الرسالة أو الإيميل. قبل النشر وصّله بخدمة إيميل (Resend / SendGrid / SMTP).
- **الخطوط** بتحمّل من Google Fonts (نفس الموقع الأصلي) — محتاجة نت عند الزائر.
- **الألوان**: الأحمر الأساسي `#C4101D` زي الموقع الفعلي.
- الروابط القديمة `.html` بتحوّل تلقائيًا على المسارات الجديدة (middleware).
