'use client';

import { usePathname } from 'next/navigation';

// Language switcher: links to the same page in the other locale and
// preserves the query string and hash (e.g. /work/motorino#film).
export default function LangLink({ lang, className = 'lang' }) {
  const pathname = usePathname() || `/${lang}`;
  const other = lang === 'ar' ? 'en' : 'ar';
  const rest = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '';

  return (
    <a
      className={className}
      href={`/${other}${rest}`}
      onClick={(e) => {
        const { search, hash } = window.location;
        if (search || hash) {
          e.preventDefault();
          window.location.href = `/${other}${rest}${search}${hash}`;
        }
      }}
    >
      <span data-l="en">العربية</span>
      <span data-l="ar">English</span>
    </a>
  );
}
