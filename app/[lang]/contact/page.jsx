import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ToTop from '@/components/ToTop';
import SiteBehavior from '@/components/SiteBehavior';
import ContactMain, { ContactSprite } from '@/components/pages/Contact';
import meta from '@/lib/page-meta.json';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = meta['contact'];
  return {
    title: lang === 'ar' ? m.title_ar : m.title_en,
    description: lang === 'ar' ? m.desc_ar : m.desc_en,
  };
}

export default async function ContactPage({ params }) {
  const { lang } = await params;
  return (
    <>
      <ContactSprite />
      <Header lang={lang} current="contact" />
      <ContactMain lang={lang} />
      <Footer lang={lang} />
      <ToTop />
      <SiteBehavior scope="home" />
    </>
  );
}
