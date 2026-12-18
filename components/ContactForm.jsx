'use client';

import { useEffect, useRef, useState } from 'react';

export default function ContactForm() {
  const formRef = useRef(null);
  const tsRef = useRef(null);
  const [status, setStatus] = useState({ text: '', ok: null });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (tsRef.current) tsRef.current.value = Date.now();
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const ar = document.documentElement.lang === 'ar';

    if (!form.checkValidity()) {
      setStatus({
        text: ar ? 'يرجى مراجعة الحقول المطلوبة.' : 'Please check the required fields.',
        ok: false,
      });
      return;
    }

    setSending(true);
    try {
      const data = new FormData(form);
      data.append('lang', ar ? 'ar' : 'en');
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      const json = await response.json();
      if (json.ok) {
        form.reset();
        if (tsRef.current) tsRef.current.value = Date.now();
        setStatus({
          text: ar
            ? 'شكرًا لك — وصلتنا رسالتك وسنعود إليك قريبًا.'
            : 'Thank you — your message has arrived. We will be in touch soon.',
          ok: true,
        });
      } else {
        setStatus({ text: json.error || (ar ? 'تعذر الإرسال.' : 'Could not send.'), ok: false });
      }
    } catch {
      setStatus({
        text: ar
          ? 'تعذر الإرسال الآن. راسلنا على info@spiritmediaproduction.com'
          : 'Could not send right now. Please email info@spiritmediaproduction.com',
        ok: false,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      ref={formRef}
      className="grid gap-7"
      id="contactForm"
      action="/api/contact"
      method="post"
      noValidate
      onSubmit={onSubmit}
    >
      <div className="mt-0 flex items-center gap-5">
        <h3 className="text-[clamp(1.4rem,2.4vw,2.2rem)] whitespace-nowrap font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal]">
          <span data-l="en">
            <span className="font-[250]">Send a </span>
            <span className="text-red">Message</span>
          </span>
          <span data-l="ar">
            <span className="text-red">أرسل رسالة</span>
          </span>
        </h3>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-red to-transparent rtl:bg-gradient-to-l"
        />
      </div>

      <div className="grid grid-cols-2 gap-7 max-[900px]:grid-cols-1">
        <div className="grid gap-[10px]">
          <label className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] text-dim`} htmlFor="f-name">
            <span data-l="en">Name</span>
            <span data-l="ar">الاسم</span>
          </label>
          <input className="w-full resize-y rounded-none border-0 border-b border-[rgba(244,241,234,.25)] bg-transparent px-0 py-[10px] font-[inherit] text-paper outline-none transition-colors duration-300 focus:border-b-red" id="f-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="grid gap-[10px]">
          <label className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] text-dim`} htmlFor="f-email">
            <span data-l="en">Email</span>
            <span data-l="ar">البريد الإلكتروني</span>
          </label>
          <input className="w-full resize-y rounded-none border-0 border-b border-[rgba(244,241,234,.25)] bg-transparent px-0 py-[10px] font-[inherit] text-paper outline-none transition-colors duration-300 focus:border-b-red" id="f-email" name="email" type="email" required autoComplete="email" />
        </div>
      </div>

      <div className="grid gap-[10px]">
        <span className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] text-dim`}>
          <span data-l="en">Inquiry type</span>
          <span data-l="ar">نوع الطلب</span>
        </span>
        <div className="flex flex-wrap gap-[10px]">
          <label className="relative">
            <input
              className="peer pointer-events-none absolute opacity-0"
              type="radio"
              name="issue"
              value="general"
              defaultChecked
            />
            <span className="inline-block cursor-pointer border border-line px-4 py-[9px] text-[.85rem] text-mute transition-all duration-300 peer-checked:border-red peer-checked:bg-red/[.15] peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
              <span data-l="en">General</span>
              <span data-l="ar">استفسار عام</span>
            </span>
          </label>
          <label className="relative">
            <input
              className="peer pointer-events-none absolute opacity-0"
              type="radio"
              name="issue"
              value="feedback"
            />
            <span className="inline-block cursor-pointer border border-line px-4 py-[9px] text-[.85rem] text-mute transition-all duration-300 peer-checked:border-red peer-checked:bg-red/[.15] peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
              <span data-l="en">Feedback</span>
              <span data-l="ar">ملاحظات</span>
            </span>
          </label>
        </div>
      </div>

      <div className="grid gap-[10px]">
        <label className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] text-dim`} htmlFor="f-msg">
          <span data-l="en">Message</span>
          <span data-l="ar">الرسالة</span>
        </label>
        <textarea className="w-full resize-y rounded-none border-0 border-b border-[rgba(244,241,234,.25)] bg-transparent px-0 py-[10px] font-[inherit] text-paper outline-none transition-colors duration-300 focus:border-b-red" id="f-msg" name="message" rows="5" required />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" type="text" tabIndex="-1" autoComplete="off" />
      </div>
      <input ref={tsRef} type="hidden" name="ts" id="f-ts" defaultValue="" />

      <div
        className={`min-h-[1.2em] text-[.95rem] ${
          status.ok === true ? 'text-[#7fd6a0]' : status.ok === false ? 'text-red-tx' : ''
        }`}
        role="status"
        aria-live="polite"
      >
        {status.text}
      </div>

      <button
        className={`group relative isolate mt-9 inline-flex items-center gap-4 overflow-hidden border-[1.5px] border-red px-[26px] py-4 font-display text-[.78rem] font-semibold uppercase tracking-[.2em] text-paper transition-colors duration-300 hover:text-paper rtl:font-ar rtl:text-base rtl:tracking-normal before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-red before:transition-transform before:duration-500 before:ease-home before:content-[""] hover:before:scale-x-100 rtl:before:origin-right mt-1 justify-self-start bg-transparent text-paper${sending ? ' pointer-events-none opacity-50' : ''}`}
        type="submit"
        disabled={sending}
      >
        <span data-l="en">Send Message</span>
        <span data-l="ar">إرسال الرسالة</span>
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.8] transition-transform duration-300 ease-home group-hover:translate-x-1 rtl:scale-x-[-1] rtl:group-hover:translate-x-1">
          <path d="M4 12h15M13 6l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}
