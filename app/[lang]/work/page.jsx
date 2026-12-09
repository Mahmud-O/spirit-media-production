import Footer from '@/components/Footer';
import SiteBehavior from '@/components/SiteBehavior';
import WorkShell from '@/components/pages/WorkShell';
import meta from '@/lib/page-meta.json';

// Static list page. Film details live at /<lang>/work/<slug>; old
// /work?p=<slug> links are redirected by middleware.js.
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = meta['work'];
  return {
    title: lang === 'ar' ? m.title_ar : m.title_en,
    description: lang === 'ar' ? m.desc_ar : m.desc_en,
  };
}

export default async function WorkPage({ params }) {
  const { lang } = await params;

  return (
    <div className="theme-work">
      <WorkShell lang={lang} />
      <Footer lang={lang} layout="work" />
      <SiteBehavior scope="work" />
    </div>
  );
}
