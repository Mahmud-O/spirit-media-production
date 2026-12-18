import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function ContactMain() {
  return (
    <>
      <main id="top">
        <section className="relative isolate flex min-h-[min(78vh,720px)] items-end overflow-hidden pb-[calc(var(--sec)+96px)] pt-[calc(var(--sec)+60px)]">
          <Image
            quality={90}
            fill
            priority
            sizes="100vw"
            className="-z-[2] object-cover object-right rtl:scale-x-[-1]"
            src="/assets/img/home/crew-red.webp"
            alt=""
          />
          <div
            className="absolute inset-0 -z-[1] [background:linear-gradient(180deg,rgba(8,1,3,.55),transparent_30%),linear-gradient(90deg,rgba(8,1,3,.95),rgba(8,1,3,.75)_45%,rgba(8,1,3,.2))] rtl:scale-x-[-1]"
            aria-hidden="true"
          />
          <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
            <div
              className="mb-7 flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-['']"
              data-rv
              data-in
            >
              <span className="font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal]">
                <span data-l="en">Contact</span>
                <span data-l="ar">تواصل معنا</span>
              </span>
            </div>
            <div className={`relative ps-[clamp(18px,2vw,28px)] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} data-rv data-in>
              <span
                aria-hidden="true"
                className="absolute inset-y-[.12em] start-0 w-1 bg-gradient-to-b from-red to-red-deep [clip-path:polygon(0_0,100%_6px,100%_100%,0_calc(100%-6px))]"
              />
              <h1 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3] font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3] text-h2`}>
                <span data-l="en">
                  <span className={`font-[250] rtl:font-[300] block`}>Your Story</span>
                  <span className={`text-red block`}>Deserves to Be Told</span>
                </span>
                <span data-l="ar">
                  <span className={`font-[250] rtl:font-[300] block`}>قصتك</span>
                  <span className={`text-red block`}>تستحق أن تُروى</span>
                </span>
              </h1>
              <p className="mt-[22px] max-w-[60ch] text-lead text-paper rtl:leading-[2]" data-l="en">
                We tell stories through a lens that makes a difference, turning ideas into inspiring
                cinematic and documentary work that leaves a lasting impression on its audience.
              </p>
              <p className="mt-[22px] max-w-[60ch] text-lead text-paper rtl:leading-[2]" data-l="ar">
                نحن نروي القصص من خلال عدسة تصنع الفارق؛ لنحوّل الأفكار إلى أعمال سينمائية ووثائقية
                ملهمة تترك أثرًا خالدًا في وجدان الجمهور.
              </p>
            </div>
          </div>
          <button
            className="absolute bottom-[clamp(20px,4vh,40px)] left-1/2 z-[3] flex -translate-x-1/2 flex-col items-center gap-3 text-mute"
            type="button"
            data-scroll="#contactForm"
            aria-label="Go to the message form"
          >
            <span className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] animate-cue`}>
              <span data-l="en">Scroll</span>
              <span data-l="ar">انزل</span>
            </span>
            <span className="relative h-14 w-px overflow-hidden bg-[rgba(244,241,234,.18)] after:absolute after:inset-x-0 after:top-[-40%] after:h-[40%] after:bg-red after:content-[''] after:animate-fall" aria-hidden="true" />
          </button>
        </section>

        <section className="relative overflow-hidden border-t border-line py-[clamp(88px,12vw,168px)]" id="reach">
          <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
            <div className="grid grid-cols-[1.35fr_1.45fr_1.2fr_1fr_1fr] border-y border-line max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1">
              {[
                { href: 'mailto:Omar@spiritmediaproduction.com', label: ['Omar Khodier', 'عمر خضير'], value: 'Omar@spiritmediaproduction.com', delay: '' },
                { href: 'mailto:info@spiritmediaproduction.com', label: ['General', 'الاستفسارات العامة'], value: 'info@spiritmediaproduction.com', delay: 'delay-[80ms]' },
                { href: 'https://www.instagram.com/spirit_media_productions/', label: ['Instagram', null], value: '@spirit_media_productions', delay: 'delay-[160ms]', ext: true },
                { href: 'https://www.facebook.com/share/1EG768brUH/', label: ['Facebook', null], value: 'Spirit Media Production', delay: 'delay-[240ms]', ext: true },
                { href: 'https://www.linkedin.com/in/omar-khodier-05b22079', label: ['LinkedIn', null], value: 'Omar Khodier', delay: 'delay-[320ms]', ext: true },
              ].map((item) => (
                <a
                  key={item.value}
                  className={`relative flex flex-col gap-3 px-5 py-7 transition-[background] duration-400 hover:[background:linear-gradient(180deg,transparent,rgba(196,16,29,.1))] [&+&]:border-s [&+&]:border-line max-[1100px]:border-b max-[1100px]:border-line max-[1100px]:[&:nth-child(odd)]:border-s-0 max-[620px]:[&+&]:border-s-0 opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${item.delay}`}
                  href={item.href}
                  {...(item.ext ? { target: '_blank', rel: 'noopener' } : {})}
                  data-rv
                >
                  <span className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] text-red-tx`}>
                    <span data-l="en">{item.label[0]}</span>
                    {item.label[1] && <span data-l="ar">{item.label[1]}</span>}
                  </span>
                  <span className="text-[.9rem] text-paper [overflow-wrap:anywhere] [unicode-bidi:isolate] rtl:text-right" dir="ltr">
                    {item.value}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-[clamp(64px,8vw,112px)] grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-[clamp(40px,6vw,96px)] max-[900px]:grid-cols-1">
              <div className="opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none" data-rv>
                <div className="mb-[clamp(28px,3vw,40px)] flex items-center gap-5 after:h-px after:flex-1 after:bg-gradient-to-r after:from-red after:to-transparent after:content-[''] rtl:after:bg-gradient-to-l">
                  <h3 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3] whitespace-nowrap text-[clamp(1.4rem,2.4vw,2.2rem)]`}>
                    <span data-l="en">
                      <span className="font-[250] rtl:font-[300]">Our </span>
                      <span className="text-red">Studio</span>
                    </span>
                    <span data-l="ar">
                      <span className="text-red">المقر</span>
                    </span>
                  </h3>
                </div>
                <p className="max-w-[60ch] text-lead text-paper rtl:leading-[2]">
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
                <div className="mt-7 aspect-[4/3] border border-line [filter:grayscale(1)_invert(.92)_contrast(.9)]">
                  <iframe
                    className="block h-full w-full border-0"
                    title="Map — Mokattam City, Cairo"
                    src="https://maps.google.com/maps?q=Mokattam%20City%2C%20Cairo%2C%20Egypt&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className={`opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export function ContactSprite() {
  return (
    <>
<svg width="0" height="0" style={{position: 'absolute'}} aria-hidden="true">
  <defs>
    <symbol id="i-eye" viewBox="0 0 48 48">
      <path d="M3 24C10 13 17 9 24 9s14 4 21 15c-7 11-14 15-21 15S10 35 3 24Z" />
      <circle cx="24" cy="24" r="8.5" fill="#C4101D" stroke="none" />
      <circle cx="24" cy="24" r="3.6" fill="#0B0B0C" stroke="none" />
      <circle cx="21.6" cy="21.4" r="1.4" fill="#F4F1EA" stroke="none" />
    </symbol>
    <symbol id="i-target" viewBox="0 0 48 48">
      <circle cx="22" cy="26" r="17" />
      <circle cx="22" cy="26" r="10.5" />
      <circle cx="22" cy="26" r="4.6" fill="#C4101D" stroke="none" />
      <path d="M22 26 40 8" stroke="#C4101D" strokeWidth="2.2" />
      <path d="M36 5v7h7" stroke="#C4101D" strokeWidth="2.2" />
    </symbol>
    <symbol id="i-mountain" viewBox="0 0 48 48">
      <path d="M3 41 18 15l8 12 6-9 13 23Z" />
      <path d="M18 15l-5.6 9.7 3.6-1.7 2.6 2.6 2.8-2.9Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M32 18l-3.3 5 2.4-.8 1.7 1.6 1.6-1.6Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-star" viewBox="0 0 48 48">
      <polygon points="24.0,6.0 28.6,18.7 42.1,19.1 31.4,27.4 35.2,40.4 24.0,32.8 12.8,40.4 16.6,27.4 5.9,19.1 19.4,18.7" fill="#C4101D" stroke="#C4101D" />
      <path d="M24 6v26.8M24 25l11.2 15.4M24 25l18.1-5.9M24 25 5.9 19.1M24 25 12.8 40.4" stroke="#0B0B0C" strokeWidth=".9" opacity=".55" />
      <polygon points="24.0,6.0 28.6,18.7 42.1,19.1 31.4,27.4 35.2,40.4 24.0,32.8 24,25" fill="#9B0A11" stroke="none" opacity=".7" />
    </symbol>
    <symbol id="i-bulb" viewBox="0 0 48 48">
      <path d="M17 31c-5-4-6-11-3-16 2-4 6-6 10-6s8 2 10 6c3 5 2 12-3 16v4H17Z" />
      <path d="M19 39h10M21 43h6" />
      <path d="M20 27l4-7 4 7" stroke="#C4101D" strokeWidth="2" />
      <path d="M24 2v3M9 8l2.4 2.2M39 8l-2.4 2.2M4 20h3M41 20h3" stroke="#C4101D" strokeWidth="2" />
    </symbol>
    <symbol id="i-people" viewBox="0 0 48 48">
      <circle cx="24" cy="13" r="5.5" fill="#C4101D" stroke="none" />
      <path d="M14 40c0-9 4.5-13 10-13s10 4 10 13Z" fill="#C4101D" stroke="none" />
      <circle cx="10" cy="18" r="4.2" />
      <circle cx="38" cy="18" r="4.2" />
      <path d="M2 39c0-7 3.5-11 8-11 2.2 0 3.9.8 5.2 2.2M46 39c0-7-3.5-11-8-11-2.2 0-3.9.8-5.2 2.2" />
    </symbol>
    <symbol id="i-leaf" viewBox="0 0 48 48">
      <path d="M25 43C13 33 15 15 33 5c6 15 3 29-8 38Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M25 43c0-12 2.4-24 8-36" stroke="#0B0B0C" strokeWidth="1.3" />
      <path d="M22 43C11 40 6 30 10 19c8 4 12 12 12 24Z" />
    </symbol>
    <symbol id="i-hand" viewBox="0 0 48 48">
      <path d="M2 17h7v15H2" />
      <path d="M46 17h-7v15h7Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M9 19l8-4 8 3M39 19l-8-3-11 7c-1.6 1.2-.6 3.8 1.6 3.4L28 24l9 7" />
      <path d="M9 30l9 7c1.6 1.4 3.8 1.4 5.2 0M37 31l-9 7c-1.8 1.4-4.2 1.2-5.6-.4M16 34l3-3M20 37l3-3.4M24 38l2.6-3" />
    </symbol>
    <symbol id="i-tv" viewBox="0 0 48 48">
      <rect x="5" y="12" width="38" height="27" rx="1.5" />
      <path d="M17 4l7 8 7-8M15 44h18" />
      <path d="M20 19l11 6.5L20 32Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-cloud" viewBox="0 0 48 48">
      <path d="M14 37h22c6 0 9.5-5 7.6-10-1.2-3.6-4.8-5.6-8.6-5C34 15 28.4 11 22 12.6 17 14 14.6 18 15 22c-5 0-8.4 4-7.6 9 .7 3.6 3.6 6 6.6 6Z" />
      <path d="M21 23l9 5.5L21 34Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-gov" viewBox="0 0 48 48">
      <path d="M5 16 24 5l19 11Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M7 19h34M11 22v14M19 22v14M29 22v14M37 22v14M8 37h32M5 42h38" />
    </symbol>
    <symbol id="i-culture" viewBox="0 0 48 48">
      <path d="M3 42 15 23l12 19Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M29 16h12M31 16v26M39 16v26M28 42h16" />
      <path d="M35 12c-2-5-7-6-10-3M35 12c1-5 6-7 10-4M35 12c-4-1-7 1-8 4M35 12c4-1 7 1 8 4" />
    </symbol>
    <symbol id="i-museum" viewBox="0 0 48 48">
      <path d="M4 18 24 6l20 12M9 18v24h30V18M4 42h40" />
      <path d="M20 22h8l-1 3c4 2 5.4 8 2.6 12H18.4c-2.8-4-1.4-10 2.6-12Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-ngo" viewBox="0 0 48 48">
      <circle cx="24" cy="19" r="11.5" />
      <ellipse cx="24" cy="19" rx="5" ry="11.5" />
      <path d="M12.5 19h23" />
      <path d="M3 30c4.6 0 8.4 3.6 12 8h18c3.6-4.4 7.4-8 12-8 0 7-6 14-21 14S3 37 3 30Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-corp" viewBox="0 0 48 48">
      <path d="M8 42V22h6v20M17 42V13h6v29M26 42V18h6v24" />
      <path d="M35 42V6h6v36Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M4 42h40" />
    </symbol>
    <symbol id="i-mega" viewBox="0 0 48 48">
      <path d="M7 19h8l17-10v28L15 27H7Z" />
      <path d="M32 9v28l-6-3.5V12.5Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M11 27l3 11h5l-3-11" />
      <path d="M37 16l6-3M37 23h7M37 30l6 3" stroke="#C4101D" strokeWidth="2" />
    </symbol>
    <symbol id="i-cap" viewBox="0 0 48 48">
      <path d="M2 19 24 9l22 10-22 10Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M11 24v10c0 4.5 26 4.5 26 0V24M43 20.5V33M41 33h4" />
    </symbol>
    <symbol id="i-music" viewBox="0 0 48 48">
      <path d="M16 32V9l16-4v20" stroke="#C4101D" strokeWidth="2.2" />
      <circle cx="11.5" cy="32.5" r="5" fill="#C4101D" stroke="#C4101D" />
      <circle cx="34" cy="34" r="10" />
      <circle cx="34" cy="34" r="2" />
      <circle cx="34" cy="28" r="2" />
      <circle cx="34" cy="40" r="2" />
      <circle cx="28" cy="34" r="2" />
      <circle cx="40" cy="34" r="2" />
    </symbol>
    <symbol id="i-calendar" viewBox="0 0 48 48">
      <rect x="4" y="9" width="34" height="30" rx="1.5" />
      <path d="M4 17h34M13 5v8M29 5v8M10 23h3M17 23h3M24 23h3M10 30h3M17 30h3" />
      <circle cx="36" cy="35" r="9" fill="#C4101D" stroke="#C4101D" />
      <path d="M36 30v5.4l3.4 2.2" stroke="#0B0B0C" strokeWidth="1.8" />
    </symbol>
    <symbol id="i-clap" viewBox="0 0 48 48">
      <rect x="5" y="20" width="38" height="22" rx="1" />
      <path d="M5 20 7 11l36-5 1 7Z" />
      <path d="M13 10l5 8M22 9l5 8M31 7.6l5 8" stroke="#C4101D" strokeWidth="2.4" />
      <path d="M11 27h26M11 33h18" />
    </symbol>
    <symbol id="i-docu" viewBox="0 0 48 48">
      <rect x="3" y="11" width="29" height="25" rx="1" />
      <path d="M3 16h29M3 31h29M8 11v5M14 11v5M20 11v5M26 11v5M8 31v5M14 31v5M20 31v5M26 31v5" />
      <path d="M14 19.5l7 4-7 4Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M30 42c0-12 7-20 16-23 0 12-6 20-16 23Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M30 42c3-8 7-13 12-17" stroke="#0B0B0C" strokeWidth="1.2" />
    </symbol>
    <symbol id="i-route" viewBox="0 0 48 48">
      <circle cx="10" cy="36" r="5" />
      <path d="M15 36h8c5 0 5-8 0-8h-6c-5 0-5-8 0-8h12" strokeDasharray="3 3" />
      <path d="M34 26V6l10 5-10 5" fill="#C4101D" stroke="#C4101D" />
      <path d="M34 26v16M30 42h8" />
    </symbol>
    <symbol id="i-post" viewBox="0 0 48 48">
      <rect x="3" y="7" width="42" height="27" rx="1.5" />
      <path d="M18 43h12M24 34v9M8 28h32M8 24h20" />
      <path d="M26 11v19" stroke="#C4101D" strokeWidth="2" />
      <path d="M9 12l7 4-7 4Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-badge" viewBox="0 0 48 48">
      <path d="M16 28 11 45l6-3 4 5 3-15M32 28l5 17-6-3-4 5-3-15" />
      <circle cx="24" cy="18" r="13" fill="#C4101D" stroke="#C4101D" />
      <circle cx="24" cy="18" r="9" stroke="#0B0B0C" strokeWidth="1.2" />
      <path d="M24 12.5l1.7 3.6 3.9.4-2.9 2.6.8 3.9-3.5-2-3.5 2 .8-3.9-2.9-2.6 3.9-.4Z" fill="#F4F1EA" stroke="none" />
    </symbol>
    <symbol id="i-gear" viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="15" stroke="#C4101D" strokeWidth="5" strokeDasharray="4.2 5.2" strokeLinecap="butt" />
      <circle cx="24" cy="24" r="12" />
      <circle cx="24" cy="20" r="3.6" />
      <path d="M17 31c1-4 3.8-6 7-6s6 2 7 6" />
    </symbol>
    <symbol id="i-camera" viewBox="0 0 48 48">
      <rect x="4" y="18" width="27" height="18" rx="1.5" />
      <circle cx="12" cy="11" r="5.5" />
      <circle cx="25" cy="11" r="5.5" />
      <path d="M31 23l12-6v20l-12-6Z" fill="#C4101D" stroke="#C4101D" />
      <circle cx="9.5" cy="23" r="1.8" fill="#C4101D" stroke="none" />
      <path d="M14 36l-4 8M21 36l4 8" />
    </symbol>
    <symbol id="i-cut" viewBox="0 0 48 48">
      <rect x="3" y="5" width="42" height="29" rx="1.5" />
      <path d="M18 43h12M24 34v9" />
      <g stroke="#C4101D" strokeWidth="2">
        <circle cx="18.5" cy="25" r="3.6" />
        <circle cx="29.5" cy="25" r="3.6" />
        <path d="M21 22.4 31 10M27 22.4 17 10" />
      </g>
    </symbol>
    <symbol id="i-globe" viewBox="0 0 48 48">
      <circle cx="24" cy="22" r="15" />
      <ellipse cx="24" cy="22" rx="6.5" ry="15" />
      <path d="M9 22h30M11 14h26M11 30h26" />
      <path d="M5 34c6 10 30 12 39-4" stroke="#C4101D" strokeWidth="2.2" />
      <path d="M38 28l6 2 1-6" stroke="#C4101D" strokeWidth="2.2" />
    </symbol>
  </defs>
</svg>
    </>
  );
}
