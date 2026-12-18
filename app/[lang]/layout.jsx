import { notFound } from 'next/navigation';
import { Archivo, Cairo, IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import '@/app/tailwind.css';

/* All type is self-hosted via next/font (preloaded, no render-blocking
   Google stylesheet, no external requests): Latin via Archivo/Inter,
   Arabic via Cairo (one variable file, wght 200..1000) + IBM Plex Sans
   Arabic. The html[lang="ar"] stacks in tailwind.css point at the Arabic
   variables, so EN fonts are never preloaded on AR pages (and vice versa). */
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
});
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});
const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-cairo',
});
const plex = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-plex',
});

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ar' }];
}

export const metadata = {
  icons: { icon: '/assets/img/favicon.svg' },
};

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  if (lang !== 'en' && lang !== 'ar') notFound();
  const ar = lang === 'ar';

  return (
    <html lang={lang} dir={ar ? 'rtl' : 'ltr'}>
      <body className={ar ? `${cairo.variable} ${plex.variable}` : `${archivo.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
