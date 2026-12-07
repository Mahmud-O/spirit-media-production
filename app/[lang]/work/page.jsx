import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WorkMain from '@/components/pages/Work';
import meta from '@/lib/page-meta.json';
import '@/app/styles/style.css';
import '@/app/styles/bridge.css';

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
    <>
      <a className="skip" href="#main"><span data-l="en">Skip to content</span><span data-l="ar">تخطَّ إلى المحتوى</span></a>
      <Header lang={lang} current="work" sorter />
      <WorkMain lang={lang} />
      <Footer lang={lang} layout="work" />
      <Script src="/assets/js/spirit-work.js" strategy="afterInteractive" />
    </>
  );
}
