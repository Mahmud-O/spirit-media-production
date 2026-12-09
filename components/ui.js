/* Shared Tailwind recipes for the home / inner pages.
   These mirror the original app/styles/home.css rules 1:1 so the markup can
   compose utilities instead of loading a stylesheet. */

export const wrap = 'mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]';

export const sec = 'relative py-[clamp(88px,12vw,168px)] overflow-hidden';

export const lab =
  'font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] ' +
  'rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal]';

export const disp =
  'font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] ' +
  'rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3]';

export const h1 = `${disp} text-h1`;
export const h2 = `${disp} text-h2`;
export const h2bts = `${disp} text-h2-bts`;
export const h2cta = `${disp} text-h2-cta`;

export const thin = 'font-[250] rtl:font-[300]';
export const red = 'text-red';

export const lead = 'text-paper text-lead rtl:leading-[2] max-w-[60ch]';
export const body = 'text-mute max-w-[62ch]';
export const bodyLg = 'text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.7] max-w-[72ch]';

/* reveal: the observer in SiteBehavior adds data-in when the block is in view */
export const rv =
  'opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home ' +
  'data-[in]:translate-y-0 data-[in]:opacity-100 ' +
  'motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none';

export const d = {
  1: 'delay-[80ms]',
  2: 'delay-[160ms]',
  3: 'delay-[240ms]',
  4: 'delay-[320ms]',
};

export const tag =
  'flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""]';

export const hblock =
  'relative ps-[clamp(18px,2vw,28px)] ' +
  'before:absolute before:inset-y-[.12em] before:start-0 before:w-1 before:content-[""] ' +
  'before:bg-gradient-to-b before:from-red before:to-red-deep ' +
  'before:[clip-path:polygon(0_0,100%_6px,100%_100%,0_calc(100%-6px))]';

export const btn =
  'group relative isolate mt-9 inline-flex items-center gap-4 overflow-hidden border-[1.5px] border-red px-[26px] py-4 ' +
  'font-display text-[.78rem] font-semibold uppercase tracking-[.2em] text-paper transition-colors duration-300 ' +
  'hover:text-paper rtl:font-ar rtl:text-base rtl:tracking-normal ' +
  'before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-red ' +
  'before:transition-transform before:duration-500 before:ease-home before:content-[""] hover:before:scale-x-100 rtl:before:origin-right';

export const btnIcon =
  'h-[18px] w-[18px] fill-none stroke-current stroke-[1.8] transition-transform duration-300 ease-home ' +
  'group-hover:translate-x-1 rtl:scale-x-[-1] rtl:group-hover:translate-x-1';
