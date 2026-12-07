import Link from 'next/link';
import LangLink from './LangLink';

// Shared site header. `current` marks the active page, `solid` matches the
// original per-page nav state, `sorter` shows the Our Work sort control.
export default function Header({ lang, current = '', solid = false, sorter = false }) {
  const wrapClass = current === 'work'
    ? 'w-full max-w-[var(--max)] mx-auto px-[var(--pad)]'
    : 'w-[var(--wrap)] !mx-auto';
  const navClass = current === 'work'
    ? 'flex w-full items-center gap-[clamp(16px,3vw,48px)]'
    : 'flex items-center gap-8 h-[84px] max-[900px]:gap-[14px] max-[620px]:h-[68px]';
  const menuClass = current === 'work'
    ? 'flex items-center gap-[clamp(14px,2.2vw,34px)]'
    : 'flex gap-7';
  const headerClass = current === 'work'
    ? 'fixed inset-x-0 top-0 z-[200] h-[var(--nav)] flex items-center'
    : 'fixed inset-x-0 top-0 z-[50]';
  const items = [
    { href: '', label: ['Home', 'الرئيسية'], key: 'home' },
    { href: '/about', label: ['About', 'من نحن'], key: 'about' },
    { href: '/expertise', label: ['Expertise', 'خبراتنا'], key: 'expertise' },
  ];

  return (
    <header className={`${headerClass} ${solid ? 'nav solid' : 'nav'}`} id="nav">
      <div className={`wrap nav-in ${wrapClass} ${navClass}`}>
        <Link className="mark mark--nav" href={`/${lang}`} aria-label="Spirit Media Production">
          <img src="/assets/img/logo-mark.svg" width="818" height="700" alt="" decoding="async" />
          <span className="mark-tx"><b>Spirit</b><i>Media Production</i></span>
        </Link>
        <nav className={`menu ${menuClass}`} id="menu" aria-label="Main">
          {items.map((it) => (
            <Link key={it.key} href={`/${lang}${it.href}`} aria-current={current === it.key ? 'page' : undefined}>
              <span data-l="en">{it.label[0]}</span><span data-l="ar">{it.label[1]}</span>
            </Link>
          ))}
          <div className="nav-dd">
            <Link href={`/${lang}/work`} className="dd-top" aria-current={current === 'work' ? 'page' : undefined} aria-haspopup="true">
              <span data-l="en">Work</span><span data-l="ar">أعمالنا</span>
              <svg className="dd-caret" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </Link>
            <div className="dd-menu" role="menu">
              <Link href={`/${lang}/work#band-full`} role="menuitem">
                <span className="dd-n">01</span>
                <span className="dd-t"><span data-l="en">Full Production &amp; Execution</span><span data-l="ar">الإنتاج والتنفيذ الكامل</span></span>
              </Link>
              <Link href={`/${lang}/work#band-post`} role="menuitem">
                <span className="dd-n">02</span>
                <span className="dd-t"><span data-l="en">Post Production &amp; Creative Solutions</span><span data-l="ar">ما بعد الإنتاج والحلول الإبداعية</span></span>
              </Link>
              <Link href={`/${lang}/work#band-support`} role="menuitem">
                <span className="dd-n">03</span>
                <span className="dd-t"><span data-l="en">Production Support &amp; Logistics</span><span data-l="ar">المشاركة في التنفيذ والخدمات اللوجستية</span></span>
              </Link>
            </div>
          </div>
          <Link href={`/${lang}/about-ceo`} aria-current={current === 'ceo' ? 'page' : undefined}>
            <span data-l="en">CEO</span><span data-l="ar">الرئيس التنفيذي</span>
          </Link>
          <Link href={`/${lang}/contact`} aria-current={current === 'contact' ? 'page' : undefined}>
            <span data-l="en">Contact</span><span data-l="ar">تواصل</span>
          </Link>
          {sorter && (
            <div className="sorter sorter--nav">
              <button className="sort-t" id="sortBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="sortMenu">
                <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h10M4 17h5" /></svg>
                <span data-sort-label=""><span data-l="en">Oldest First</span><span data-l="ar">القديم أولاً</span></span>
              </button>
              <div className="sort-m" id="sortMenu" role="menu">
                <button className="sort-o" type="button" role="menuitemradio" data-sort="newest" aria-checked="false">
                  <span data-l="en">Newest First</span><span data-l="ar">الحديث أولاً</span>
                  <svg className="tk" viewBox="0 0 24 24"><path d="M4 12l6 6L20 6" /></svg>
                </button>
                <button className="sort-o" type="button" role="menuitemradio" data-sort="oldest" aria-checked="true">
                  <span data-l="en">Oldest First</span><span data-l="ar">القديم أولاً</span>
                  <svg className="tk" viewBox="0 0 24 24"><path d="M4 12l6 6L20 6" /></svg>
                </button>
              </div>
            </div>
          )}
        </nav>
        <LangLink lang={lang} />
        <button className="burger" id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
      </div>
    </header>
  );
}
