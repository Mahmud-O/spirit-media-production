import Image from 'next/image';

export default function ExpertiseMain({ lang }) {
  return (
    <>
      <main id="top">
        <section className="relative isolate flex min-h-[min(78vh,720px)] items-end overflow-hidden pb-[var(--sec)] pt-[calc(var(--sec)+60px)]">
          <Image
            quality={90}
            fill
            priority
            sizes="100vw"
            className="-z-[2] object-cover object-right rtl:scale-x-[-1]"
            src="/assets/img/home/studio-band.webp"
            alt=""
          />
          <div
            className="absolute inset-0 -z-[1] [background:linear-gradient(180deg,rgba(8,1,3,.55),transparent_30%),linear-gradient(90deg,rgba(8,1,3,.95),rgba(8,1,3,.75)_45%,rgba(8,1,3,.2)),linear-gradient(0deg,var(--color-ink),transparent_40%)] rtl:scale-x-[-1]"
            aria-hidden="true"
          />
          <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
            <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv data-in>
              <span data-l="en">What We Do</span>
              <span data-l="ar">ماذا نقدم</span>
            </div>
            <div className={`relative ps-[clamp(18px,2vw,28px)] before:absolute before:inset-y-[.12em] before:start-0 before:w-1 before:content-[""] before:bg-gradient-to-b before:from-red before:to-red-deep before:[clip-path:polygon(0_0,100%_6px,100%_100%,0_calc(100%-6px))] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv data-in>
              <h1 className="font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3] text-h2">
                <span data-l="en">
                  <span className={`font-[250] rtl:font-[300] block`}>Our</span>
                  <span className={`text-red block`}>Expertise</span>
                </span>
                <span data-l="ar">
                  <span className={`font-[250] rtl:font-[300] block`}>خبراتنا</span>
                  <span className={`text-red block`}>الأساسية</span>
                </span>
              </h1>
              <p className="mt-[18px] font-display text-[clamp(1rem,1.7vw,1.4rem)] font-medium uppercase tracking-[.14em] text-red-tx [font-stretch:118%] rtl:font-ar rtl:text-[clamp(1.15rem,2vw,1.6rem)] rtl:tracking-normal">
                <span data-l="en">
                  We provide fully integrated production services across every stage of the creative process.
                </span>
                <span data-l="ar">
                  نقدم خدمات إنتاج متكاملة تغطي جميع مراحل العملية الإبداعية، بدءًا من تطوير الفكرة وحتى إنتاج وتسليم المحتوى بجودة احترافية.
                </span>
              </p>
            </div>
          </div>
        </section>

        <section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden border-t border-line`} id="services">
          <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
            <div className={`relative mt-[clamp(56px,7vw,96px)] grid grid-cols-6 gap-[clamp(12px,1.6vw,24px)] before:absolute before:inset-x-[calc(100%/12)] before:top-[27px] before:h-0.5 before:origin-left before:scale-x-100 before:bg-[repeating-linear-gradient(90deg,#C4101D_0_10px,transparent_10px_18px)] before:opacity-75 before:transition-transform before:duration-[1.8s] before:ease-home before:content-[""] rtl:before:origin-right max-[1100px]:grid-cols-3 max-[1100px]:gap-y-14 max-[1100px]:before:hidden max-[620px]:grid-cols-1 max-[620px]:gap-y-10`} id="track">
              <div className={`group relative text-center max-[620px]:grid max-[620px]:grid-cols-[56px_1fr] max-[620px]:gap-x-5 max-[620px]:text-start opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} data-rv data-in>
                <div className={`relative z-[1] mx-auto grid h-14 w-14 place-items-center bg-ink font-display text-[.95rem] font-bold text-paper [font-stretch:125%] before:absolute before:inset-0 before:-z-[1] before:rotate-45 before:border-2 before:border-red before:bg-ink before:transition-colors before:duration-[.4s] before:content-[""] group-hover:before:bg-red max-[620px]:m-0 max-[620px]:[grid-row:1/5]`}>01</div>
                <svg className="mx-auto mt-7 h-[58px] w-[58px] shrink-0 fill-none stroke-paper stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_.5s_var(--ease-home),filter_.5s] group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))] max-[620px]:hidden">
                  <use href="#i-bulb" />
                </svg>
                <h4 className="mt-4 flex min-h-[2.6em] items-center justify-center font-display text-[.98rem] font-bold leading-[1.3] [font-stretch:112%] rtl:font-ar rtl:text-[1.12rem] rtl:leading-[1.5] max-[620px]:mt-[10px] max-[620px]:min-h-0 max-[620px]:justify-start">
                  <span data-l="en">Original Content Development</span>
                  <span data-l="ar">تطوير المحتوى الأصلي</span>
                </h4>
                <div className="mx-auto mb-[14px] mt-4 h-0.5 w-7 bg-red transition-[width] duration-500 ease-home max-[620px]:mx-0" />
                <ul className="grid gap-2 px-1 text-start" data-l="en">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Research &amp; Development</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Creative Concepts</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Documentary Development</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Scriptwriting</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Editorial Strategy</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Historical &amp; Cultural Research</li>
                </ul>
                <ul className="grid gap-2 px-1 text-start" data-l="ar">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>البحث والتطوير</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>تطوير الأفكار الإبداعية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>تطوير الأفلام الوثائقية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>كتابة السيناريو</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>الاستراتيجية التحريرية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>البحث التاريخي والثقافي</li>
                </ul>
              </div>

              <div className={`group relative text-center max-[620px]:grid max-[620px]:grid-cols-[56px_1fr] max-[620px]:gap-x-5 max-[620px]:text-start opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv data-in>
                <div className={`relative z-[1] mx-auto grid h-14 w-14 place-items-center bg-ink font-display text-[.95rem] font-bold text-paper [font-stretch:125%] before:absolute before:inset-0 before:-z-[1] before:rotate-45 before:border-2 before:border-red before:bg-ink before:transition-colors before:duration-[.4s] before:content-[""] group-hover:before:bg-red max-[620px]:m-0 max-[620px]:[grid-row:1/5]`}>02</div>
                <svg className="mx-auto mt-7 h-[58px] w-[58px] shrink-0 fill-none stroke-paper stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_.5s_var(--ease-home),filter_.5s] group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))] max-[620px]:hidden">
                  <use href="#i-clap" />
                </svg>
                <h4 className="mt-4 flex min-h-[2.6em] items-center justify-center font-display text-[.98rem] font-bold leading-[1.3] [font-stretch:112%] rtl:font-ar rtl:text-[1.12rem] rtl:leading-[1.5] max-[620px]:mt-[10px] max-[620px]:min-h-0 max-[620px]:justify-start">
                  <span data-l="en">Production</span>
                  <span data-l="ar">الإنتاج</span>
                </h4>
                <div className="mx-auto mb-[14px] mt-4 h-0.5 w-7 bg-red transition-[width] duration-500 ease-home max-[620px]:mx-0" />
                <ul className="grid gap-2 px-1 text-start" data-l="en">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Documentary Films</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Television Programs</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Commercials</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Corporate Films</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Brand Storytelling</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Concert &amp; Live Event Production</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Short Films</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Digital Originals</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Animation &amp; Motion Graphics</li>
                </ul>
                <ul className="grid gap-2 px-1 text-start" data-l="ar">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إنتاج الأفلام الوثائقية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إنتاج البرامج التلفزيونية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إنتاج الإعلانات التجارية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إنتاج الأفلام السينمائية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>سرد قصص العلامات التجارية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إنتاج الحفلات والفعاليات المباشرة</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إنتاج الأفلام القصيرة</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إنتاج المحتوى الرقمي الأصلي</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>الرسوم المتحركة والموشن جرافيك</li>
                </ul>
              </div>

              <div className={`group relative text-center max-[620px]:grid max-[620px]:grid-cols-[56px_1fr] max-[620px]:gap-x-5 max-[620px]:text-start opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv data-in>
                <div className={`relative z-[1] mx-auto grid h-14 w-14 place-items-center bg-ink font-display text-[.95rem] font-bold text-paper [font-stretch:125%] before:absolute before:inset-0 before:-z-[1] before:rotate-45 before:border-2 before:border-red before:bg-ink before:transition-colors before:duration-[.4s] before:content-[""] group-hover:before:bg-red max-[620px]:m-0 max-[620px]:[grid-row:1/5]`}>03</div>
                <svg className="mx-auto mt-7 h-[58px] w-[58px] shrink-0 fill-none stroke-paper stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_.5s_var(--ease-home),filter_.5s] group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))] max-[620px]:hidden">
                  <use href="#i-gear" />
                </svg>
                <h4 className="mt-4 flex min-h-[2.6em] items-center justify-center font-display text-[.98rem] font-bold leading-[1.3] [font-stretch:112%] rtl:font-ar rtl:text-[1.12rem] rtl:leading-[1.5] max-[620px]:mt-[10px] max-[620px]:min-h-0 max-[620px]:justify-start">
                  <span data-l="en">Production Services</span>
                  <span data-l="ar">خدمات الإنتاج</span>
                </h4>
                <div className="mx-auto mb-[14px] mt-4 h-0.5 w-7 bg-red transition-[width] duration-500 ease-home max-[620px]:mx-0" />
                <ul className="grid gap-2 px-1 text-start" data-l="en">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Executive Production</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Line Production</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Production Management</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Location Management</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Casting Coordination</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Equipment &amp; Crew Management</li>
                </ul>
                <ul className="grid gap-2 px-1 text-start" data-l="ar">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>الإنتاج التنفيذي</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إدارة مواقع التصوير (التصاريح الأمنية والموافقات)</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>تنسيق اختيار المواهب</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>إدارة المعدات وفرق العمل</li>
                </ul>
              </div>

              <div className={`group relative text-center max-[620px]:grid max-[620px]:grid-cols-[56px_1fr] max-[620px]:gap-x-5 max-[620px]:text-start opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[240ms]`} data-rv data-in>
                <div className={`relative z-[1] mx-auto grid h-14 w-14 place-items-center bg-ink font-display text-[.95rem] font-bold text-paper [font-stretch:125%] before:absolute before:inset-0 before:-z-[1] before:rotate-45 before:border-2 before:border-red before:bg-ink before:transition-colors before:duration-[.4s] before:content-[""] group-hover:before:bg-red max-[620px]:m-0 max-[620px]:[grid-row:1/5]`}>04</div>
                <svg className="mx-auto mt-7 h-[58px] w-[58px] shrink-0 fill-none stroke-paper stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_.5s_var(--ease-home),filter_.5s] group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))] max-[620px]:hidden">
                  <use href="#i-camera" />
                </svg>
                <h4 className="mt-4 flex min-h-[2.6em] items-center justify-center font-display text-[.98rem] font-bold leading-[1.3] [font-stretch:112%] rtl:font-ar rtl:text-[1.12rem] rtl:leading-[1.5] max-[620px]:mt-[10px] max-[620px]:min-h-0 max-[620px]:justify-start">
                  <span data-l="en">Cinematography</span>
                  <span data-l="ar">التصوير السينمائي</span>
                </h4>
                <div className="mx-auto mb-[14px] mt-4 h-0.5 w-7 bg-red transition-[width] duration-500 ease-home max-[620px]:mx-0" />
                <ul className="grid gap-2 px-1 text-start" data-l="en">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Multi-Camera Production</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Cinema Camera Systems</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Drone Cinematography</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Studio &amp; Location Production</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Lighting Design</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Visual Direction</li>
                </ul>
                <ul className="grid gap-2 px-1 text-start" data-l="ar">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>الإنتاج متعدد الكاميرات</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>أنظمة كاميرات السينما الاحترافية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>التصوير السينمائي بالطائرات بدون طيار</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>التصوير داخل الاستوديو وفي مواقع التصوير</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>تصميم الإضاءة</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>الإخراج البصري</li>
                </ul>
              </div>

              <div className={`group relative text-center max-[620px]:grid max-[620px]:grid-cols-[56px_1fr] max-[620px]:gap-x-5 max-[620px]:text-start opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[320ms]`} data-rv data-in>
                <div className={`relative z-[1] mx-auto grid h-14 w-14 place-items-center bg-ink font-display text-[.95rem] font-bold text-paper [font-stretch:125%] before:absolute before:inset-0 before:-z-[1] before:rotate-45 before:border-2 before:border-red before:bg-ink before:transition-colors before:duration-[.4s] before:content-[""] group-hover:before:bg-red max-[620px]:m-0 max-[620px]:[grid-row:1/5]`}>05</div>
                <svg className="mx-auto mt-7 h-[58px] w-[58px] shrink-0 fill-none stroke-paper stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_.5s_var(--ease-home),filter_.5s] group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))] max-[620px]:hidden">
                  <use href="#i-cut" />
                </svg>
                <h4 className="mt-4 flex min-h-[2.6em] items-center justify-center font-display text-[.98rem] font-bold leading-[1.3] [font-stretch:112%] rtl:font-ar rtl:text-[1.12rem] rtl:leading-[1.5] max-[620px]:mt-[10px] max-[620px]:min-h-0 max-[620px]:justify-start">
                  <span data-l="en">Post Production</span>
                  <span data-l="ar">ما بعد الإنتاج</span>
                </h4>
                <div className="mx-auto mb-[14px] mt-4 h-0.5 w-7 bg-red transition-[width] duration-500 ease-home max-[620px]:mx-0" />
                <ul className="grid gap-2 px-1 text-start" data-l="en">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Editing</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Cinematic Color Grading</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Sound Design</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Audio Mixing</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Motion Graphics</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Visual Effects</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Mastering &amp; Delivery</li>
                </ul>
                <ul className="grid gap-2 px-1 text-start" data-l="ar">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>المونتاج</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>التلوين</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>التصميم الصوتي</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>المكساج الصوتي</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>الموشن جرافيك</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>المؤثرات البصرية</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>الماسترينج والتسليم النهائي</li>
                </ul>
              </div>

              <div className={`group relative text-center max-[620px]:grid max-[620px]:grid-cols-[56px_1fr] max-[620px]:gap-x-5 max-[620px]:text-start opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[320ms]`} data-rv data-in>
                <div className={`relative z-[1] mx-auto grid h-14 w-14 place-items-center bg-ink font-display text-[.95rem] font-bold text-paper [font-stretch:125%] before:absolute before:inset-0 before:-z-[1] before:rotate-45 before:border-2 before:border-red before:bg-ink before:transition-colors before:duration-[.4s] before:content-[""] group-hover:before:bg-red max-[620px]:m-0 max-[620px]:[grid-row:1/5]`}>06</div>
                <svg className="mx-auto mt-7 h-[58px] w-[58px] shrink-0 fill-none stroke-paper stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_.5s_var(--ease-home),filter_.5s] group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))] max-[620px]:hidden">
                  <use href="#i-globe" />
                </svg>
                <h4 className="mt-4 flex min-h-[2.6em] items-center justify-center font-display text-[.98rem] font-bold leading-[1.3] [font-stretch:112%] rtl:font-ar rtl:text-[1.12rem] rtl:leading-[1.5] max-[620px]:mt-[10px] max-[620px]:min-h-0 max-[620px]:justify-start">
                  <span data-l="en">Distribution</span>
                  <span data-l="ar">التوزيع</span>
                </h4>
                <div className="mx-auto mb-[14px] mt-4 h-0.5 w-7 bg-red transition-[width] duration-500 ease-home max-[620px]:mx-0" />
                <ul className="grid gap-2 px-1 text-start" data-l="en">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Broadcast Delivery</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Digital Distribution</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Festival Submission</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>Archive Management</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>International Content Delivery</li>
                </ul>
                <ul className="grid gap-2 px-1 text-start" data-l="ar">
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>تسليم المحتوى للقنوات والمنصات</li>
                  <li className={`relative ps-4 text-[.84rem] leading-[1.45] text-mute before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] rtl:text-[.95rem] rtl:leading-[1.7]`}>التوزيع الرقمي</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          className="relative isolate flex min-h-[min(92vh,860px)] items-center overflow-hidden border-t border-line bg-[#0a0204]"
          id="cta"
        >
          <Image
            quality={90}
            fill
            sizes="100vw"
            className="-z-[3] object-cover object-right rtl:scale-x-[-1]"
            src="/assets/img/home/crew-red.webp"
            alt=""
          />
          <div
            className="absolute inset-0 -z-[2] [background:linear-gradient(90deg,rgba(8,1,3,.95)_0%,rgba(8,1,3,.82)_38%,rgba(8,1,3,.25)_70%,rgba(8,1,3,.15))] rtl:scale-x-[-1] max-[900px]:scale-x-100! max-[900px]:[background:linear-gradient(180deg,rgba(8,1,3,.55),rgba(8,1,3,.9)_60%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 -z-[2] animate-haze-slow [background:radial-gradient(45%_55%_at_80%_35%,rgba(196,16,29,.35),transparent_70%),radial-gradient(60%_50%_at_70%_100%,rgba(155,10,17,.35),transparent_70%)] rtl:scale-x-[-1]"
            aria-hidden="true"
          />
          <div
            className="absolute start-0 top-1/2 -z-[1] aspect-square w-[min(78vh,720px)] animate-focus [transform:translate(-58%,-50%)] rtl:animate-focus-r rtl:[transform:translate(58%,-50%)] max-[900px]:opacity-[.45]"
            aria-hidden="true"
          >
            <i className={`absolute rounded-full inset-0 border-2 [border-color:rgba(226,69,79,.55)] [box-shadow:0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]`} />
            <i className={`absolute rounded-full inset-[8%] border [border-color:rgba(226,69,79,.35)] [box-shadow:0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]`} />
            <i className={`absolute rounded-full inset-[17%] border-[3px] [border-color:rgba(196,16,29,.7)] [box-shadow:0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]`} />
            <i className={`absolute rounded-full inset-[27%] border-2 [border-color:rgba(226,69,79,.25)] [box-shadow:0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]`} />
            <i
              className={`absolute rounded-full inset-[36%] border-2 [border-color:rgba(255,120,120,.4)] [background:radial-gradient(circle,rgba(196,16,29,.9),rgba(155,10,17,.45)_45%,rgba(0,0,0,.9)_70%)] [box-shadow:0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]`}
            />
            <i
              className={`absolute rounded-full inset-[45%] border-0 [background:radial-gradient(circle_at_40%_40%,rgba(255,180,170,.6),transparent_55%)] [box-shadow:none]`}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-[-50%] z-[1] animate-grain opacity-[.06] [background-image:var(--grain-soft)]"
            aria-hidden="true"
          />
          <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
            <div className="relative py-[var(--sec)] ps-[clamp(0px,14vw,240px)] max-[900px]:ps-0">
              <p className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] mb-[22px] text-red-tx opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} data-rv>
                <span data-l="en">Your Story Deserves to Be Told</span>
                <span data-l="ar">قصتك تستحق أن تُروى</span>
              </p>
              <h2 className={`max-w-[16ch] font-display text-[clamp(2.4rem,6.2vw,5.6rem)] font-bold uppercase leading-[1.02] [font-stretch:85%] rtl:font-ar rtl:text-[clamp(2.2rem,5vw,4.4rem)] rtl:leading-[1.35] rtl:normal-case rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
                <span data-l="en">
                  And it deserves to be told the way it truly deserves
                  <em className="not-italic text-red">.</em>
                </span>
                <span data-l="ar">
                  وتستحق أن تُحكى بالأسلوب الذي يليق بها حقًا
                  <em className="not-italic text-red">.</em>
                </span>
              </h2>
              <div className={`mb-6 mt-[30px] h-0.5 w-16 bg-red opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv />
              <p className={`max-w-[52ch] text-[rgba(244,241,234,.78)] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-l="en" data-rv>
                We tell stories through a lens that makes a difference, turning ideas into inspiring cinematic and documentary work that leaves a lasting impression on its audience.
              </p>
              <p className={`max-w-[52ch] text-[rgba(244,241,234,.78)] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-l="ar" data-rv>
                نحن نروي القصص من خلال عدسة تصنع الفارق؛ لنحوّل الأفكار إلى أعمال سينمائية ووثائقية ملهمة تترك أثرًا خالدًا في وجدان الجمهور.
              </p>
              <a className={`group relative isolate mt-9 inline-flex items-center gap-4 overflow-hidden border-[1.5px] border-red px-[26px] py-4 font-display text-[.78rem] font-semibold uppercase tracking-[.2em] text-paper transition-colors duration-300 hover:text-paper rtl:font-ar rtl:text-base rtl:tracking-normal before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-red before:transition-transform before:duration-500 before:ease-home before:content-[""] hover:before:scale-x-100 rtl:before:origin-right [font-stretch:112%] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[240ms]`} href={`/${lang}/contact`} data-rv>
                <span data-l="en">Contact Us</span>
                <span data-l="ar">تواصل معنا</span>
                <svg className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.8] transition-transform duration-300 ease-home group-hover:translate-x-1 rtl:scale-x-[-1] rtl:group-hover:translate-x-1" viewBox="0 0 24 24">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export function ExpertiseSprite() {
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
