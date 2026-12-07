import { NextResponse } from 'next/server';

// Legacy .html paths from the old static site redirect to the new locale routes.
const LEGACY = {
  '/index.html': '',
  '/about.html': '/about',
  '/about-ceo.html': '/about-ceo',
  '/expertise.html': '/expertise',
  '/contact.html': '/contact',
  '/work.html': '/work',
};

// Old project links looked like /en/work?p=<slug>. Detail pages are now real
// routes (/en/work/<slug>), so forward the query form instead of breaking it.
const PROJECT_PATH = /^\/(en|ar)\/work$/;

export function middleware(req) {
  const { pathname } = req.nextUrl;

  if (pathname === '/') {
    const al = (req.headers.get('accept-language') || '').toLowerCase();
    const lang = al.startsWith('ar') ? 'ar' : 'en';
    const res = NextResponse.redirect(new URL(`/${lang}`, req.url));
    // The redirect depends on Accept-Language, so caches must key on it too.
    res.headers.set('Vary', 'Accept-Language');
    return res;
  }

  const project = pathname.match(PROJECT_PATH);
  if (project) {
    const slug = req.nextUrl.searchParams.get('p');
    if (slug) {
      const url = req.nextUrl.clone();
      url.pathname = `/${project[1]}/work/${encodeURIComponent(slug)}`;
      url.searchParams.delete('p');
      return NextResponse.redirect(url);
    }
    return;
  }

  if (Object.prototype.hasOwnProperty.call(LEGACY, pathname)) {
    const url = req.nextUrl.clone();
    url.pathname = `/en${LEGACY[pathname]}`;
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: [
    '/',
    '/index.html',
    '/about.html',
    '/about-ceo.html',
    '/expertise.html',
    '/contact.html',
    '/work.html',
    '/:lang(en|ar)/work',
  ],
};
