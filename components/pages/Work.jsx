'use client';

import { memo, useMemo } from 'react';
import Image from 'next/image';
import { SPIRIT_WORKS, SPIRIT_DIVISIONS } from '@/content/work-data';
import { WorkPanel } from './WorkPanel';

export { WorkPanel };

const mp = (path) =>
  !path || path.startsWith('/') || /^https?:\/\//i.test(path) ? path : `/${path}`;

/* Division band header: full-width still with the division title over
   it, then that division's project panels. */

const Band = memo(function Band({ division, items, lang, first }) {
  return (
    <section className={`mt-[clamp(44px,7vw,110px)] ${first ? 'mt-0!' : ''}`} id={`band-${division.id}`}>
      <figure className="relative m-0 flex aspect-[2.2/1] min-h-[clamp(420px,52vh,660px)] w-full max-w-full overflow-hidden bg-ink-2 max-[760px]:aspect-[3/4] max-[760px]:min-h-0">
        {division.image ? (
          <Image
            quality={90}
            fill
            priority={first}
            sizes="100vw"
            className="object-cover rtl:scale-x-[-1] max-[760px]:object-[76%_50%]"
            src={mp(division.image)}
            alt=""
          />
        ) : (
          <span className="absolute inset-0 grid place-content-center justify-items-center gap-[1.4em] overflow-hidden bg-ink-2" aria-hidden="true">
            <span className="pointer-events-none absolute inset-[-50%] z-0 animate-grain opacity-[.045] [background-image:var(--grain)]" />
            <span className="absolute start-1/2 top-1/2 aspect-square w-[clamp(120px,15vw,210px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,241,234,.07)] pointer-events-none rtl:translate-x-1/2" />
            <span className="relative font-display text-[clamp(3.2rem,8vw,7rem)] font-semibold leading-none tracking-[-.03em] text-[rgba(244,241,234,.20)]">{division.n}</span>
          </span>
        )}
        <span className={`pointer-events-none absolute inset-0 [background-image:linear-gradient(180deg,rgba(11,11,12,.62),rgba(11,11,12,0)_26%),linear-gradient(to_right,rgba(11,11,12,.93)_0%,rgba(11,11,12,.80)_28%,rgba(11,11,12,.34)_54%,rgba(11,11,12,0)_76%),linear-gradient(to_top,rgba(11,11,12,.80)_0%,rgba(11,11,12,0)_58%)] rtl:[background-image:linear-gradient(180deg,rgba(11,11,12,.62),rgba(11,11,12,0)_26%),linear-gradient(to_left,rgba(11,11,12,.93)_0%,rgba(11,11,12,.80)_28%,rgba(11,11,12,.34)_54%,rgba(11,11,12,0)_76%),linear-gradient(to_top,rgba(11,11,12,.80)_0%,rgba(11,11,12,0)_58%)] max-[760px]:[background-image:linear-gradient(180deg,rgba(11,11,12,.62),rgba(11,11,12,0)_20%),linear-gradient(to_top,rgba(11,11,12,.96)_0%,rgba(11,11,12,.88)_34%,rgba(11,11,12,.38)_62%,rgba(11,11,12,0)_86%)]`} aria-hidden="true" />
        <figcaption className="absolute inset-x-0 bottom-0 px-[var(--pad)] pb-[clamp(26px,4vw,56px)] max-[760px]:pb-[clamp(22px,6vw,34px)]">
          <span className="mx-auto block w-[min(100%,var(--max))] px-0">
            <span className="block max-w-[min(100%,60rem)] max-[760px]:max-w-none">
              <span className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em]  [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case mb-[.55em] text-red`}>{division.n}</span>
              <span
                className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d2 rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] block max-w-[20ch] text-paper [text-shadow:0_2px_40px_rgba(11,11,12,.8)] [text-wrap:balance] max-[760px]:max-w-[14ch]`}
              >
                {division.title[lang] || division.title.en}
              </span>
              {(division.lead || division.desc) && (
                <span className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em]  [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case mt-[clamp(14px,1.8vw,22px)] text-red`}>
                  {(division.lead && (division.lead[lang] || division.lead.en)) || ''}
                </span>
              )}
              {division.desc && (
                <span className="mt-[.75em] block max-w-[52ch] font-ui text-[clamp(.92rem,1.05vw,1.02rem)] leading-[1.66] text-t-70 [text-shadow:0_1px_26px_rgba(11,11,12,.9)] rtl:font-ar rtl:leading-[1.95]">
                  {division.desc[lang] || division.desc.en}
                </span>
              )}
            </span>
          </span>
        </figcaption>
      </figure>
      <div className="mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)]">
        <div className="block">
          {items.map((p) => (
            <WorkPanel key={p.id} p={p} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
});

export default function WorkMain({ lang, sort = 'oldest', onSort }) {
  const order = sort === 'newest' ? 'newest' : 'oldest';

  /* Group projects into division bands once per sort order instead of
     re-filtering the whole list on every render. */
  const bands = useMemo(() => {
    const list = SPIRIT_WORKS.slice().sort((a, b) => {
      const ay = a.year || 0;
      const by = b.year || 0;
      return order === 'oldest' ? ay - by : by - ay;
    });
    return SPIRIT_DIVISIONS.map((division, index) => ({
      division,
      items: list.filter((p) => p.division === division.id),
      first: index === 0,
    })).filter((band) => band.items.length);
  }, [order]);

  return (
    <main id="main">
      <h1 className="sr-only">{lang === 'ar' ? 'أعمالنا' : 'Our Work'}</h1>
      <div id="listView">
        <section id="top" className="relative pb-(--sec)">
          <div id="works">
            <div className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] max-[900px]:block`}>
              <div
                className="mb-4.5 mt-[clamp(22px,6vw,32px)] hidden w-max max-w-full border border-[rgba(244,241,234,.18)] max-[900px]:mt-[calc(var(--nav)+18px)] max-[900px]:flex"
                role="radiogroup"
              >
                <button type="button" role="radio" aria-checked={order === 'oldest'} data-s="oldest" className="border-0 bg-transparent px-[1.3em] py-[.95em] font-display text-[.7rem] font-semibold uppercase tracking-[.18em] text-t-70 [font-stretch:112%] aria-checked:bg-red aria-checked:text-paper rtl:font-ar rtl:text-[.9rem] rtl:normal-case rtl:tracking-normal" onClick={() => onSort?.('oldest')}>
                  <span data-l="en">Oldest First</span>
                  <span data-l="ar">القديم أولاً</span>
                </button>
                <button type="button" role="radio" aria-checked={order === 'newest'} data-s="newest" className="border-0 bg-transparent px-[1.3em] py-[.95em] font-display text-[.7rem] font-semibold uppercase tracking-[.18em] text-t-70 [font-stretch:112%] aria-checked:bg-red aria-checked:text-paper rtl:font-ar rtl:text-[.9rem] rtl:normal-case rtl:tracking-normal" onClick={() => onSort?.('newest')}>
                  <span data-l="en">Newest First</span>
                  <span data-l="ar">الحديث أولاً</span>
                </button>
              </div>
            </div>
            {bands.map((band) => (
              <Band key={band.division.id} division={band.division} items={band.items} lang={lang} first={band.first} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
