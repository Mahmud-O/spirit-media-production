import Link from 'next/link';

export default function Footer({ lang, layout = 'home' }) {
  const wrapClass = layout === 'work'
    ? 'w-full max-w-[var(--max)] mx-auto px-[var(--pad)]'
    : 'w-[var(--wrap)] !mx-auto';
  const gridClass = layout === 'work'
    ? 'grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-[var(--gap)] max-[900px]:grid-cols-2 max-[560px]:grid-cols-1'
    : 'grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1';
  return (
<footer className="ftr">
  <div className={`wrap ${wrapClass}`}>
    <div className={`ftr-grid ${gridClass}`}>
      <div>
        <a className="mark mark--ftr" href="#top" aria-label="Spirit Media Production">
          <img src="/assets/img/logo-mark.svg" width="818" height="700" alt="" loading="lazy" decoding="async" />
          <span className="mark-tx">
            <b>
              Spirit
            </b>
            <i>
              Media Production
            </i>
          </span>
        </a>
        <p className="body" style={{marginTop: '20px', fontSize: '.92rem', maxWidth: '30ch'}}>
          <span data-l="en">
            Where Stories Become Legacy.
          </span>
          <span data-l="ar">
            حين تتحول القصص إلى إرث.
          </span>
        </p>
      </div>
      <div>
        <h4 className="lab">
          <span data-l="en">
            Contact
          </span>
          <span data-l="ar">
            تواصل
          </span>
        </h4>
        <ul>
          <li>
            <a href="mailto:Omar@spiritmediaproduction.com">
              Omar@spiritmediaproduction.com
            </a>
          </li>
          <li>
            <a href="mailto:info@spiritmediaproduction.com">
              info@spiritmediaproduction.com
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="lab">
          <span data-l="en">
            Navigate
          </span>
          <span data-l="ar">
            تصفح
          </span>
        </h4>
        <ul>
          <li>
            <Link href={`/${lang}/about`}>
              <span data-l="en">
                About
              </span>
              <span data-l="ar">
                من نحن
              </span>
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/expertise`}>
              <span data-l="en">
                Expertise
              </span>
              <span data-l="ar">
                خبراتنا
              </span>
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/work`}>
              <span data-l="en">
                Work
              </span>
              <span data-l="ar">
                أعمالنا
              </span>
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/about-ceo`}>
              <span data-l="en">
                CEO
              </span>
              <span data-l="ar">
                الرئيس التنفيذي
              </span>
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/contact`}>
              <span data-l="en">
                Contact
              </span>
              <span data-l="ar">
                تواصل
              </span>
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="lab">
          <span data-l="en">
            Studio
          </span>
          <span data-l="ar">
            المقر
          </span>
        </h4>
        <p>
          <span data-l="en">
            Mokattam City
            <br />
            Cairo, Egypt
          </span>
          <span data-l="ar">
            مدينة المقطم
            <br />
            القاهرة، مصر
          </span>
        </p>
        <div className="socs">
          <a href="https://www.instagram.com/spirit_media_productions/" target="_blank" rel="noopener" aria-label="Instagram">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="https://www.facebook.com/share/1EG768brUH/" target="_blank" rel="noopener" aria-label="Facebook">
            <svg viewBox="0 0 24 24">
              <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6H17l.5-4h-4V8.8c0-.5.3-.8.5-.8Z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/omar-khodier-05b22079" target="_blank" rel="noopener" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M7.5 10v7M7.5 7v.01M11.5 17v-4.2c0-1.7 1-2.8 2.4-2.8s2.1 1 2.1 2.8V17M11.5 10v7" />
            </svg>
          </a>
          <a href="https://www.tiktok.com/@spiritmediaproduction?lang=en" target="_blank" rel="noopener" aria-label="TikTok">
            <svg viewBox="0 0 24 24">
              <path d="M13.5 3.5v11a3.5 3.5 0 1 1-3.5-3.5" />
              <path d="M13.5 3.5c.4 2.7 2.3 4.6 5 4.8" />
            </svg>
          </a>
        </div>
      </div>
    </div>
    <div className="ftr-bottom">
      <span>
        © 2026 Spirit Media Production
      </span>
      <span>
        <span data-l="en">
          Crafting Stories. Creating Impact. Preserving Legacy.
        </span>
        <span data-l="ar">
          نصوغ القصص. نصنع التأثير. نحافظ على الإرث.
        </span>
      </span>
    </div>
  </div>
</footer>
  );
}
