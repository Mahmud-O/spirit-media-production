'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import LangLink from './LangLink';

// Shared site header. `current` marks the active page, `solid` matches the
// original per-page nav state, `sorter` shows the Our Work sort control.
export default function Header({ lang, current = '', solid = false, sorter = false, sort = 'oldest', onSort }) {
  const work = current === 'work';
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!sortOpen) return undefined;
    const onDoc = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) setSortOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setSortOpen(false);
    };
    document.addEventListener('click', onDoc);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDoc);
      window.removeEventListener('keydown', onKey);
    };
  }, [sortOpen]);

  const lit = solid || stuck;

  const items = [
    { href: '', label: ['Home', 'الرئيسية'], key: 'home' },
    { href: '/about', label: ['About', 'من نحن'], key: 'about' },
    { href: '/expertise', label: ['Expertise', 'خبراتنا'], key: 'expertise' },
  ];

  return (
    <header
      className={
        'fixed inset-x-0 top-0 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-500 ease-e2 ' +
        (work ? 'z-[200] flex h-[76px] items-center' : 'z-50') +
        (lit ? ' border-hair-soft bg-ink/[.86] backdrop-blur-[18px] backdrop-saturate-[1.3]' : '')
      }
      id="nav"
    >
      <div
        className={`${work ? 'mx-auto w-full max-w-[1560px] px-[clamp(20px,5vw,80px)]' : 'mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]'} ${work ? 'flex w-full items-center gap-[clamp(16px,3vw,48px)]' : 'flex h-[84px] items-center gap-8 max-[900px]:gap-[14px] max-[620px]:h-[68px]'}`}
      >
        <Link
          className="me-auto lg:ltr:pl-22 block shrink-0 leading-none transition-opacity duration-300 hover:opacity-[.78]"
          href={`/${lang}`}
          aria-label="Spirit Media Production"
        >
          <span dir="ltr" className="flex items-center gap-[.72em]">
            <Image
              src="/assets/img/logo-mark.svg"
              width={818}
              height={700}
              unoptimized
              alt=""
              className="h-[clamp(34px,3.6vw,44px)] w-auto shrink-0"
            />
            <span className="block leading-none">
              <b className="block font-display text-[1.02rem] font-bold uppercase tracking-[.3em] text-paper pe-[.3em] max-[420px]:text-[.92rem] max-[420px]:tracking-[.24em]">
                Spirit
              </b>
              <i className="mt-[.62em] block ps-[.16em] font-ui text-[.5rem] font-medium uppercase not-italic tracking-[.26em] text-t-70 max-[420px]:text-[.46rem] max-[420px]:tracking-[.2em]">
                Media Production
              </i>
            </span>
          </span>
        </Link>

        <nav
          className={`menu flex items-center ${
            (work ? 'gap-[clamp(14px,2.2vw,34px)]' : 'gap-7') +
            (open
              ? work
                ? ' max-[900px]:visible max-[900px]:opacity-100 max-[900px]:translate-y-0'
                : ' max-[900px]:translate-y-0'
              : work
                ? ' max-[900px]:invisible max-[900px]:opacity-0 max-[900px]:-translate-y-2.5'
                : ' max-[900px]:-translate-y-[120%]') +
            (work
              ? ' max-[900px]:fixed max-[900px]:inset-x-0 max-[900px]:bottom-0 max-[900px]:top-[76px] max-[900px]:z-[190] max-[900px]:flex-col max-[900px]:items-start max-[900px]:justify-center max-[900px]:gap-0 max-[900px]:bg-ink max-[900px]:px-[clamp(20px,5vw,80px)] max-[900px]:pb-[12vh] max-[900px]:transition-all max-[900px]:duration-500'
              : ' max-[900px]:fixed max-[900px]:inset-x-0 max-[900px]:top-[84px] max-[900px]:flex-col max-[900px]:gap-0 max-[900px]:border-b max-[900px]:border-line max-[900px]:bg-ink/[.97] max-[900px]:px-[clamp(16px,4vw,56px)] max-[900px]:pb-7 max-[900px]:pt-3 max-[900px]:transition-transform max-[900px]:duration-500 max-[620px]:top-[68px]')
          }`}
          id="menu"
          aria-label="Main"
          onClick={(e) => {
            if (e.target.closest('a')) setOpen(false);
          }}
        >
          {items.map((it) => (
            <Link
              key={it.key}
              className={`relative py-[6px] text-[.82rem] font-medium tracking-[.06em] text-mute transition-colors duration-300 hover:text-paper aria-[current=page]:text-paper after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-300 after:ease-home hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 rtl:text-[.95rem] rtl:tracking-normal rtl:after:origin-right ${work ? 'max-[900px]:w-full max-[900px]:border-b max-[900px]:border-hair-soft max-[900px]:py-[.34em] max-[900px]:font-display max-[900px]:text-[clamp(2rem,9vw,3.2rem)] max-[900px]:normal-case max-[900px]:tracking-[-.01em] max-[900px]:text-t-70 max-[900px]:after:hidden rtl:max-[900px]:font-bold rtl:max-[900px]:text-[clamp(1.8rem,8vw,2.8rem)]' : 'max-[900px]:w-full max-[900px]:border-b max-[900px]:border-line max-[900px]:py-[14px] max-[900px]:text-base max-[900px]:after:hidden'}`}
              href={`/${lang}${it.href}`}
              aria-current={current === it.key ? 'page' : undefined}
            >
              <span data-l="en">{it.label[0]}</span>
              <span data-l="ar">{it.label[1]}</span>
            </Link>
          ))}

          <div className="group/navdd relative flex items-center max-[900px]:w-full max-[900px]:flex-col max-[900px]:items-stretch">
            <Link
              href={`/${lang}/work`}
              className={`relative py-[6px] text-[.82rem] font-medium tracking-[.06em] text-mute transition-colors duration-300 hover:text-paper aria-[current=page]:text-paper after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-300 after:ease-home hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 rtl:text-[.95rem] rtl:tracking-normal rtl:after:origin-right ${work ? 'max-[900px]:w-full max-[900px]:border-b max-[900px]:border-hair-soft max-[900px]:py-[.34em] max-[900px]:font-display max-[900px]:text-[clamp(2rem,9vw,3.2rem)] max-[900px]:normal-case max-[900px]:tracking-[-.01em] max-[900px]:text-t-70 max-[900px]:after:hidden rtl:max-[900px]:font-bold rtl:max-[900px]:text-[clamp(1.8rem,8vw,2.8rem)]' : 'max-[900px]:w-full max-[900px]:border-b max-[900px]:border-line max-[900px]:py-[14px] max-[900px]:text-base max-[900px]:after:hidden'} inline-flex items-center gap-1.5`}
              aria-current={current === 'work' ? 'page' : undefined}
              aria-haspopup="true"
            >
              <span data-l="en">Work</span>
              <span data-l="ar">أعمالنا</span>
              <svg
                className="h-3 w-3 fill-none stroke-current stroke-2 transition-transform duration-300 group-hover/navdd:rotate-180 group-focus-within/navdd:rotate-180 max-[900px]:hidden"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </Link>
            <div
              className="invisible absolute top-full z-[300] mt-[10px] min-w-[340px] -translate-y-2 border border-line border-t-2 border-t-red bg-ink/[.97] p-[10px] opacity-0 shadow-[0_18px_40px_rgba(0,0,0,.5)] transition-all duration-300 before:absolute before:inset-x-0 before:bottom-full before:h-[14px] group-hover/navdd:visible group-hover/navdd:translate-y-0 group-hover/navdd:opacity-100 group-focus-within/navdd:visible group-focus-within/navdd:translate-y-0 group-focus-within/navdd:opacity-100 rtl:-start-[18px] max-[900px]:static max-[900px]:visible max-[900px]:m-0 max-[900px]:mt-0 max-[900px]:min-w-0 max-[900px]:translate-y-0 max-[900px]:border-0 max-[900px]:bg-transparent max-[900px]:p-0 max-[900px]:pb-1.5 max-[900px]:opacity-100 max-[900px]:shadow-none max-[900px]:before:hidden"
              role="menu"
            >
              <Link className={`flex items-baseline gap-[14px] px-[14px] py-3 text-[.88rem] leading-[1.35] tracking-[.02em] text-paper/[.78] transition-colors duration-200 hover:bg-red/[.14] hover:text-paper rtl:text-base max-[900px]:ps-[18px] max-[900px]:pe-0 rtl:max-[900px]:ps-0 rtl:max-[900px]:pe-[18px]`} href={`/${lang}/work#band-full`} role="menuitem">
                <span className="shrink-0 font-display text-[.78rem] font-bold tracking-[.1em] text-red-tx [font-stretch:125%]">01</span>
                <span><span data-l="en">Full Production &amp; Execution</span><span data-l="ar">الإنتاج والتنفيذ الكامل</span></span>
              </Link>
              <Link className={`flex items-baseline gap-[14px] px-[14px] py-3 text-[.88rem] leading-[1.35] tracking-[.02em] text-paper/[.78] transition-colors duration-200 hover:bg-red/[.14] hover:text-paper rtl:text-base max-[900px]:ps-[18px] max-[900px]:pe-0 rtl:max-[900px]:ps-0 rtl:max-[900px]:pe-[18px]`} href={`/${lang}/work#band-support`} role="menuitem">
                <span className="shrink-0 font-display text-[.78rem] font-bold tracking-[.1em] text-red-tx [font-stretch:125%]">02</span>
                <span><span data-l="en">Production Support &amp; Logistics</span><span data-l="ar">المشاركة في التنفيذ والخدمات اللوجستية</span></span>
              </Link>
              <Link className={`flex items-baseline gap-[14px] px-[14px] py-3 text-[.88rem] leading-[1.35] tracking-[.02em] text-paper/[.78] transition-colors duration-200 hover:bg-red/[.14] hover:text-paper rtl:text-base max-[900px]:ps-[18px] max-[900px]:pe-0 rtl:max-[900px]:ps-0 rtl:max-[900px]:pe-[18px]`} href={`/${lang}/work#band-post`} role="menuitem">
                <span className="shrink-0 font-display text-[.78rem] font-bold tracking-[.1em] text-red-tx [font-stretch:125%]">03</span>
                <span><span data-l="en">Post Production &amp; Creative Solutions</span><span data-l="ar">ما بعد الإنتاج والحلول الإبداعية</span></span>
              </Link>
            </div>
          </div>

          <Link
            href={`/${lang}/about-ceo`}
            className={`relative py-[6px] text-[.82rem] font-medium tracking-[.06em] text-mute transition-colors duration-300 hover:text-paper aria-[current=page]:text-paper after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-300 after:ease-home hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 rtl:text-[.95rem] rtl:tracking-normal rtl:after:origin-right ${work ? 'max-[900px]:w-full max-[900px]:border-b max-[900px]:border-hair-soft max-[900px]:py-[.34em] max-[900px]:font-display max-[900px]:text-[clamp(2rem,9vw,3.2rem)] max-[900px]:normal-case max-[900px]:tracking-[-.01em] max-[900px]:text-t-70 max-[900px]:after:hidden rtl:max-[900px]:font-bold rtl:max-[900px]:text-[clamp(1.8rem,8vw,2.8rem)]' : 'max-[900px]:w-full max-[900px]:border-b max-[900px]:border-line max-[900px]:py-[14px] max-[900px]:text-base max-[900px]:after:hidden'}`}
            aria-current={current === 'ceo' ? 'page' : undefined}
          >
            <span data-l="en">CEO</span>
            <span data-l="ar">الرئيس التنفيذي</span>
          </Link>
          <Link
            href={`/${lang}/contact`}
            className={`relative py-[6px] text-[.82rem] font-medium tracking-[.06em] text-mute transition-colors duration-300 hover:text-paper aria-[current=page]:text-paper after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-300 after:ease-home hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 rtl:text-[.95rem] rtl:tracking-normal rtl:after:origin-right ${work ? 'max-[900px]:w-full max-[900px]:border-b max-[900px]:border-hair-soft max-[900px]:py-[.34em] max-[900px]:font-display max-[900px]:text-[clamp(2rem,9vw,3.2rem)] max-[900px]:normal-case max-[900px]:tracking-[-.01em] max-[900px]:text-t-70 max-[900px]:after:hidden rtl:max-[900px]:font-bold rtl:max-[900px]:text-[clamp(1.8rem,8vw,2.8rem)]' : 'max-[900px]:w-full max-[900px]:border-b max-[900px]:border-line max-[900px]:py-[14px] max-[900px]:text-base max-[900px]:after:hidden'}`}
            aria-current={current === 'contact' ? 'page' : undefined}
          >
            <span data-l="en">Contact</span>
            <span data-l="ar">تواصل</span>
          </Link>

          {sorter && (
            <div ref={sortRef} className="relative hidden min-[901px]:block">
              <button
                className="inline-flex items-center gap-[.8em] py-[.6em] font-ui text-[.72rem] font-medium uppercase tracking-[.16em] text-t-70 transition-colors duration-300 hover:text-red-tx aria-expanded:text-red-tx rtl:text-[.9rem] rtl:tracking-normal"
                id="sortBtn"
                type="button"
                aria-haspopup="true"
                aria-expanded={sortOpen}
                aria-controls="sortMenu"
                onClick={() => setSortOpen((v) => !v)}
              >
                <svg className="h-4 w-4 fill-none stroke-current stroke-[1.3]" viewBox="0 0 24 24">
                  <path d="M4 7h16M4 12h10M4 17h5" />
                </svg>
                <span>
                  <span data-l="en">{sort === 'oldest' ? 'Oldest First' : 'Newest First'}</span>
                  <span data-l="ar">{sort === 'oldest' ? 'القديم أولاً' : 'الحديث أولاً'}</span>
                </span>
              </button>
              <div
                className={`absolute end-0 top-[calc(100%+12px)] z-[60] min-w-[230px] border border-hair bg-ink-2 transition-all duration-300 ${
                  sortOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1.5 opacity-0'
                }`}
                id="sortMenu"
                role="menu"
              >
                <button
                  className="flex w-full items-center gap-[.9em] border-b border-hair-soft px-[1.3em] py-[1.05em] text-start text-[.9rem] text-t-46 transition-colors duration-300 hover:bg-paper/[.04] hover:text-paper aria-checked:text-red-tx"
                  type="button"
                  role="menuitemradio"
                  aria-checked={sort === 'newest'}
                  onClick={() => {
                    onSort?.('newest');
                    setSortOpen(false);
                  }}
                >
                  <span data-l="en">Newest First</span>
                  <span data-l="ar">الحديث أولاً</span>
                  <svg className={`ms-auto h-3.5 w-3.5 fill-none stroke-current stroke-[1.6] ${sort === 'newest' ? 'opacity-100' : 'opacity-0'}`} viewBox="0 0 24 24">
                    <path d="M4 12l6 6L20 6" />
                  </svg>
                </button>
                <button
                  className="flex w-full items-center gap-[.9em] px-[1.3em] py-[1.05em] text-start text-[.9rem] text-t-46 transition-colors duration-300 hover:bg-paper/[.04] hover:text-paper aria-checked:text-red-tx"
                  type="button"
                  role="menuitemradio"
                  aria-checked={sort === 'oldest'}
                  onClick={() => {
                    onSort?.('oldest');
                    setSortOpen(false);
                  }}
                >
                  <span data-l="en">Oldest First</span>
                  <span data-l="ar">القديم أولاً</span>
                  <svg className={`ms-auto h-3.5 w-3.5 fill-none stroke-current stroke-[1.6] ${sort === 'oldest' ? 'opacity-100' : 'opacity-0'}`} viewBox="0 0 24 24">
                    <path d="M4 12l6 6L20 6" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </nav>

        <LangLink
          lang={lang}
          className={
            work
              ? 'shrink-0 py-[.7em] font-ui text-[.72rem] font-medium uppercase tracking-[.16em] text-t-46 transition-colors duration-300 hover:text-red-tx'
              : 'shrink-0 border border-line px-[14px] py-2 text-[.82rem] transition-colors duration-300 hover:border-red'
          }
        />

        <button
          className={`relative hidden shrink-0 max-[900px]:block ${
            work ? 'h-[34px] w-[34px]' : 'h-10 w-10'
          }`}
          id="burger"
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute bg-paper transition-transform duration-300 ${
              work ? 'inset-x-1 h-px' : 'inset-x-[9px] h-0.5'
            } ${work ? 'top-3' : 'top-[15px]'} ${open ? 'translate-y-[4.5px] rotate-45' : ''}`}
          />
          <span
            className={`absolute bg-paper transition-transform duration-300 ${
              work ? 'inset-x-1 h-px' : 'inset-x-[9px] h-0.5'
            } ${work ? 'top-[21px]' : 'top-[23px]'} ${open ? '-translate-y-[4.5px] -rotate-45' : ''}`}
          />
        </button>
      </div>
    </header>
  );
}
