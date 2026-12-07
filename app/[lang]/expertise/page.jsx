import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ToTop from '@/components/ToTop';
import ExpertiseMain, { ExpertiseSprite } from '@/components/pages/Expertise';
import meta from '@/lib/page-meta.json';
import '@/app/styles/home.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = meta['expertise'];
  return {
    title: lang === 'ar' ? m.title_ar : m.title_en,
    description: lang === 'ar' ? m.desc_ar : m.desc_en,
  };
}

export default async function ExpertisePage({ params }) {
  const { lang } = await params;
  return (
    <>
      <ExpertiseSprite />
      <Header lang={lang} current="expertise" solid />
      <ExpertiseMain lang={lang} />
      <Footer lang={lang} />
      <ToTop />
      <Script src="/assets/js/spirit-site.js" strategy="afterInteractive" />
    </>
  );
}
