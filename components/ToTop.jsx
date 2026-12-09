'use client';

import { useEffect, useState } from 'react';

export default function ToTop() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const onScroll = () => setOn(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      className={`group fixed bottom-[clamp(18px,3vw,32px)] end-[clamp(18px,3vw,32px)] z-[150] grid h-[52px] w-[52px] place-items-center transition-all duration-500 ease-home ${
        on ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      id="totop"
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
    >
      <span
        aria-hidden="true"
        className="absolute inset-[7px] rotate-45 bg-red shadow-[0_8px_24px_rgba(196,16,29,.4)] transition-all duration-500 ease-home group-hover:rotate-[225deg] group-hover:bg-red-deep"
      />
      <svg className="relative h-5 w-5 fill-none stroke-white stroke-2" viewBox="0 0 24 24">
        <path d="M12 19V6M6 12l6-6 6 6" />
      </svg>
    </button>
  );
}
