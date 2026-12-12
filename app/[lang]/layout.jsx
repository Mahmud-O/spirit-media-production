import { notFound } from 'next/navigation';
import { Archivo, Inter } from 'next/font/google';
import '@/app/tailwind.css';

/* Latin type is self-hosted via next/font (preloaded, no render-blocking
   Google stylesheet, no external requests). Arabic families stay on the
   Google Fonts link below — Cairo as one variable file instead of six
   static weights. The html[lang="ar"] rules in tailwind.css point the
   display/ui stacks at the Arabic families, so EN fonts are never
   preloaded on AR pages (and vice versa). */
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
      <head>
        {ar && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link
              href="https://fonts.googleapis.com/css2?family=Cairo:wght@200..1000&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap"
              rel="stylesheet"
            />
          </>
        )}
      </head>
      <body className={ar ? undefined : `${archivo.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
