import Link from 'next/link';
import Image from 'next/image';

export default function Footer({ lang, layout = 'home' }) {
  const work = layout === 'work';

  return (
    <footer
      className={
        work
          ? 'border-t border-hair-soft pt-[clamp(50px,7vw,84px)]'
          : 'border-t border-line bg-[#080809] pt-[clamp(56px,7vw,88px)] pb-8'
      }
    >
      <div className={work ? 'mx-auto w-full max-w-[1560px] px-[clamp(20px,5vw,80px)]' : 'mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]'}>
        <div className={work ? 'grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-[clamp(28px,5vw,90px)] max-[900px]:grid-cols-2 max-[560px]:grid-cols-1' : 'grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1'}>
          <div>
            <a
              className={
                work
                  ? 'flex w-max max-w-full flex-col items-start gap-[.9em] leading-none transition-opacity duration-300 hover:opacity-[.78] rtl:[direction:ltr] rtl:ms-auto rtl:me-0'
                  : 'flex w-max max-w-full flex-row items-center gap-[.8em] leading-none transition-opacity duration-300 hover:opacity-[.78] rtl:[direction:ltr] rtl:ms-auto rtl:me-0'
              }
              href="#top"
              aria-label="Spirit Media Production"
            >
              <Image
                src="/assets/img/logo-mark.svg"
                width={818}
                height={700}
                unoptimized
                alt=""
                className={work ? 'h-auto w-[clamp(64px,6.4vw,82px)] shrink-0' : 'h-[clamp(44px,4.4vw,56px)] w-auto shrink-0'}
              />
              <span className="block leading-none">
                <b
                  className={`block font-display font-bold uppercase tracking-[.3em] text-paper pe-[.3em] ${
                    work ? 'text-[1.22rem]' : 'text-[1.22rem]'
                  }`}
                >
                  Spirit
                </b>
                <i
                  className={`mt-[.62em] block ps-[.16em] font-ui font-medium uppercase not-italic text-t-70 ${
                    work ? 'text-[.56rem] tracking-[.26em]' : 'text-[.56rem] tracking-[.26em]'
                  }`}
                >
                  Media Production
                </i>
              </span>
            </a>
            <p className="mt-5 max-w-[30ch] text-[.92rem] text-mute">
              <span data-l="en">Where Stories Become Legacy.</span>
              <span data-l="ar">حين تتحول القصص إلى إرث.</span>
            </p>
          </div>

          <div>
            <h4 className="mb-[1.4em] text-dim text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:normal-case rtl:tracking-normal">
              <span data-l="en">Contact</span>
              <span data-l="ar">تواصل</span>
            </h4>
            <ul className={work ? 'grid gap-[.95em]' : 'grid gap-[10px]'}>
              <li>
                <a className={work ? 'text-[.92rem] text-t-46 transition-colors duration-300 hover:text-paper' : 'text-[.92rem] text-mute transition-colors duration-300 hover:text-paper'} href="mailto:Omar@spiritmediaproduction.com">
                  Omar@spiritmediaproduction.com
                </a>
              </li>
              <li>
                <a className={work ? 'text-[.92rem] text-t-46 transition-colors duration-300 hover:text-paper' : 'text-[.92rem] text-mute transition-colors duration-300 hover:text-paper'} href="mailto:info@spiritmediaproduction.com">
                  info@spiritmediaproduction.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-[1.4em] text-dim text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:normal-case rtl:tracking-normal">
              <span data-l="en">Navigate</span>
              <span data-l="ar">تصفح</span>
            </h4>
            <ul className={work ? 'grid gap-[.95em]' : 'grid gap-[10px]'}>
              <li><Link className={work ? 'text-[.92rem] text-t-46 transition-colors duration-300 hover:text-paper' : 'text-[.92rem] text-mute transition-colors duration-300 hover:text-paper'} href={`/${lang}/about`}><span data-l="en">About</span><span data-l="ar">من نحن</span></Link></li>
              <li><Link className={work ? 'text-[.92rem] text-t-46 transition-colors duration-300 hover:text-paper' : 'text-[.92rem] text-mute transition-colors duration-300 hover:text-paper'} href={`/${lang}/expertise`}><span data-l="en">Expertise</span><span data-l="ar">خبراتنا</span></Link></li>
              <li><Link className={work ? 'text-[.92rem] text-t-46 transition-colors duration-300 hover:text-paper' : 'text-[.92rem] text-mute transition-colors duration-300 hover:text-paper'} href={`/${lang}/work`}><span data-l="en">Work</span><span data-l="ar">أعمالنا</span></Link></li>
              <li><Link className={work ? 'text-[.92rem] text-t-46 transition-colors duration-300 hover:text-paper' : 'text-[.92rem] text-mute transition-colors duration-300 hover:text-paper'} href={`/${lang}/about-ceo`}><span data-l="en">CEO</span><span data-l="ar">الرئيس التنفيذي</span></Link></li>
              <li><Link className={work ? 'text-[.92rem] text-t-46 transition-colors duration-300 hover:text-paper' : 'text-[.92rem] text-mute transition-colors duration-300 hover:text-paper'} href={`/${lang}/contact`}><span data-l="en">Contact</span><span data-l="ar">تواصل</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-[1.4em] text-dim text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:normal-case rtl:tracking-normal">
              <span data-l="en">Studio</span>
              <span data-l="ar">المقر</span>
            </h4>
            <p className={`text-[.92rem] ${work ? 'text-t-46' : 'text-mute'}`}>
              <span data-l="en">Mokattam City<br />Cairo, Egypt</span>
              <span data-l="ar">مدينة المقطم<br />القاهرة، مصر</span>
            </p>
            <div className="mt-5 flex gap-[10px]">
              {[
                {
                  label: 'Instagram',
                  href: 'https://www.instagram.com/spirit_media_productions/',
                  path: (
                    <>
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
                    </>
                  ),
                },
                {
                  label: 'Facebook',
                  href: 'https://www.facebook.com/share/1EG768brUH/',
                  path: <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6H17l.5-4h-4V8.8c0-.5.3-.8.5-.8Z" />,
                },
                {
                  label: 'LinkedIn',
                  href: 'https://www.linkedin.com/in/omar-khodier-05b22079',
                  path: (
                    <>
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M7.5 10v7M7.5 7v.01M11.5 17v-4.2c0-1.7 1-2.8 2.4-2.8s2.1 1 2.1 2.8V17M11.5 10v7" />
                    </>
                  ),
                },
                {
                  label: 'TikTok',
                  href: 'https://www.tiktok.com/@spiritmediaproduction?lang=en',
                  path: (
                    <>
                      <path d="M13.5 3.5v11a3.5 3.5 0 1 1-3.5-3.5" />
                      <path d="M13.5 3.5c.4 2.7 2.3 4.6 5 4.8" />
                    </>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  className="grid h-10 w-10 place-items-center border border-line text-mute transition-colors duration-300 hover:border-red hover:text-paper"
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={
                      work
                        ? 'h-[18px] w-[18px] fill-current stroke-none'
                        : 'h-[18px] w-[18px] fill-none stroke-current stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]'
                    }
                  >
                    {s.path}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className={
            work
              ? 'mt-[clamp(44px,6vw,74px)] flex flex-wrap items-center justify-between gap-[18px] border-t border-hair-soft py-[26px] text-[.78rem] text-t-28 max-[620px]:flex-col'
              : 'mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6 text-[.8rem] text-dim max-[620px]:flex-col'
          }
        >
          <span>© 2026 Spirit Media Production</span>
          <span>
            <span data-l="en">Crafting Stories. Creating Impact. Preserving Legacy.</span>
            <span data-l="ar">نصوغ القصص. نصنع التأثير. نحافظ على الإرث.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
