/* All user-facing labels for the work list page, in one place.
   Edit copy here; components only call txt() / kindText(). */

const KINDS = {
  doc: { watch: ['Watch the Documentary', 'مشاهدة الفيلم الوثائقي'], sum: ['Documentary Summary', 'ملخص الفيلم الوثائقي'], stills: ['Stills from the Documentary', 'صور من الفيلم الوثائقي'], eps: ['Episodes', 'الحلقات'] },
  drama: { watch: ['Watch the Docudrama', 'مشاهدة الدراما الوثائقية'], sum: ['Docudrama Summary', 'ملخص الدراما الوثائقية'], stills: ['Stills from the Docudrama', 'صور من الدراما الوثائقية'], eps: ['Episodes', 'الحلقات'] },
  series: { watch: ['Watch the Series', 'مشاهدة السلسلة'], sum: ['Series Summary', 'ملخص السلسلة'], stills: ['Stills from the Series', 'صور من السلسلة'], eps: ['Episodes', 'الحلقات'] },
  prog: { watch: ['Watch the Programme', 'مشاهدة البرنامج'], sum: ['Programme Summary', 'ملخص البرنامج'], stills: ['Stills from the Programme', 'صور من البرنامج'], eps: ['Episodes', 'الحلقات'] },
  reel: { watch: ['Watch the Showreel', 'مشاهدة الشوريل'], sum: ['About the Showreel', 'عن الشوريل'], stills: ['Stills from the Showreel', 'صور من الشوريل'], eps: ['Pieces', 'الأجزاء'] },
  ad: { watch: ['Watch the Commercial', 'مشاهدة الإعلان'], sum: ['About the Commercial', 'عن الإعلان'], stills: ['Stills from the Commercial', 'صور من الإعلان'], eps: ['Spots', 'الإعلانات'] },
  corp: { watch: ['Watch the Corporate Film', 'مشاهدة الفيلم المؤسسي'], sum: ['About the Film', 'عن الفيلم'], stills: ['Stills from the Film', 'صور من الفيلم'], eps: ['Films', 'الأفلام'] },
  exhib: { watch: ['Watch the Films', 'مشاهدة الأفلام'], sum: ['About the Films', 'عن الأفلام'], stills: ['Stills from the Films', 'الأفلام'], eps: ['The Films', 'الأفلام'] },
  short: { watch: ['Watch the Short Film', 'مشاهدة الفيلم القصير'], sum: ['Film Summary', 'ملخص الفيلم'], stills: ['Stills from the Film', 'صور من الفيلم'], eps: ['Episodes', 'الحلقات'] },
  film: { watch: ['Watch the Film', 'مشاهدة الفيلم'], sum: ['Film Summary', 'ملخص الفيلم'], stills: ['Stills from the Film', 'صور من الفيلم'], eps: ['Episodes', 'الحلقات'] },
};

function kindOf(p) {
  if (p?.kind && KINDS[p.kind]) return p.kind;
  const c = ((p?.category && p.category.en) || '').toLowerCase();
  if (/showreel/.test(c)) return 'reel';
  if (/programme|program|television/.test(c)) return 'prog';
  if (/series/.test(c)) return 'series';
  if (/drama/.test(c)) return 'drama';
  if (/exhibition/.test(c)) return 'exhib';
  if (/commercial|advert/.test(c)) return 'ad';
  if (/corporate/.test(c)) return 'corp';
  if (/short/.test(c)) return 'short';
  if (/documentary/.test(c)) return 'doc';
  return 'film';
}

/* Resolve a {en, ar} label entry for the active language. */
export const txt = (entry, lang) => entry?.[lang] || entry?.en || '';

/* Label for a project kind slot ('watch' | 'sum' | 'stills' | 'eps'). */
export const kindText = (p, key, lang) => {
  const v = KINDS[kindOf(p)][key];
  return lang === 'ar' ? v[1] : v[0];
};

export const actionLabels = {
  view: { en: 'View Project', ar: 'تفاصيل المشروع' },
  promo: { en: 'The Promo', ar: 'البرومو' },
  poster: { en: 'The Poster', ar: 'البوستر' },
  soundtrack: { en: 'Soundtrack', ar: 'الموسيقى التصويرية' },
};

export const panelLabels = {
  about: { en: 'About the Work', ar: 'عن العمل' },
  more: { en: 'From the Work', ar: 'من العمل' },
  tracks: { en: 'tracks', ar: 'مقطوعة' },
};
