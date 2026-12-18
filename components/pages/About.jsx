import Image from 'next/image';

export default function AboutMain({ lang }) {
  return (
    <>
      <main id="top">
<section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden flex min-h-[min(78vh,720px)] items-end isolate`}>
  <Image quality={90} fill priority sizes="100vw" className="-z-[2] object-cover object-[right_center] rtl:[transform:scaleX(-1)]" src="/assets/img/home/hero-poster.webp" alt="" />
  <div className="absolute inset-0 -z-[1] [background:linear-gradient(180deg,rgba(8,1,3,.55),transparent_30%),linear-gradient(90deg,rgba(8,1,3,.95),rgba(8,1,3,.75)_45%,rgba(8,1,3,.2)),linear-gradient(0deg,var(--color-ink),transparent_40%)] rtl:[transform:scaleX(-1)]" aria-hidden="true">
  </div>
  <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
    <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv data-in>
      <span data-l="en">
        About 
      </span>
      <span data-l="ar">
         نحن
      </span>
    </div>
    <div className={`relative ps-[clamp(18px,2vw,28px)] before:absolute before:inset-y-[.12em] before:start-0 before:w-1 before:content-[""] before:bg-gradient-to-b before:from-red before:to-red-deep before:[clip-path:polygon(0_0,100%_6px,100%_100%,0_calc(100%-6px))] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv data-in>
      <h1 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3] text-h2 [&_[data-l]>span]:block`}>
        <span data-l="en">
          <span>
            Beyond
          </span>
          <span className="font-[250] rtl:font-[300]">
            the Story
          </span>
        </span>
        <span data-l="ar">
          <span>
            ما وراء
          </span>
          <span className="font-[250] rtl:font-[300]">
            القصة
          </span>
        </span>
      </h1>
      <p className="mt-4.5 font-display text-[clamp(1rem,1.7vw,1.4rem)] font-medium uppercase tracking-[.14em] [font-stretch:118%] text-red-tx rtl:text-[clamp(1.15rem,2vw,1.6rem)] rtl:tracking-normal rtl:[font-stretch:normal]">
        <span data-l="en">
          Crafting Stories. Preserving Legacy.
        </span>
        <span data-l="ar">
          نصوغ القصص. ونحفظ الإرث.
        </span>
      </p>
    </div>
  </div>
</section>
<section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden border-t border-line`} id="who">
  <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
    <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv>
      <span data-l="en">
        01 — Who We Are
      </span>
      <span data-l="ar">
        ٠١ — من نحن
      </span>
    </div>
    <div className="mt-[clamp(48px,6vw,80px)] grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-[clamp(32px,5vw,80px)] max-[900px]:grid-cols-1">
      <div>
        <div data-l="en">
          <p className={`text-paper text-[clamp(1.22rem,1.75vw,1.52rem)] leading-[1.65] max-w-[60ch] [&_a]:border-b [&_a]:border-current [&_a]:text-red-tx rtl:text-[clamp(1.28rem,1.85vw,1.6rem)] rtl:leading-[1.95] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} data-rv>
            Founded in 2014 by producer and director{" "} 
            <a href={`/${lang}/about-ceo`} style={{ borderBottom: '1px solid currentColor' }}> Omar Ahmed Khodier </a>
            , Spirit Media Production is an independent premium media production company dedicated to developing and producing world-class visual content that resonates across cultures and generations.
          </p>
          <p className={`mt-4 text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] max-w-[64ch] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
            Driven by a passion for authentic storytelling and cinematic excellence, the company has established itself as a trusted creative partner for broadcasters, cultural institutions, government entities, and international organizations seeking compelling, high-impact productions.
          </p>
          <p className={`mt-4 text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] max-w-[64ch] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv>
            For more than a decade, Spirit Media Production has transformed complex ideas, historical narratives, and human experiences into visually captivating productions that combine artistic vision with the highest international production standards. Every project is approached with meticulous research, cinematic craftsmanship, and an unwavering commitment to authenticity.
          </p>
          <p className={`mt-4 text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] max-w-[64ch] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[240ms]`} data-rv>
            From award-caliber documentaries and television productions to commercial campaigns, live events, branded content, and digital media, our work is distinguished by exceptional storytelling, technical precision, and powerful visual identity.
          </p>
        </div>
        <div data-l="ar">
          <p className={`text-paper text-[clamp(1.22rem,1.75vw,1.52rem)] leading-[1.65] max-w-[60ch] [&_a]:border-b [&_a]:border-current [&_a]:text-red-tx rtl:text-[clamp(1.28rem,1.85vw,1.6rem)] rtl:leading-[1.95] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} data-rv>
            تأسست Spirit Media Production عام 2014 على يد المنتج والمخرج 
            <a href={`/${lang}/about-ceo`}>
             {' '} عمر أحمد خضير
            </a>
            ، وهي شركة مستقلة متخصصة في الإنتاج الإعلامي الراقي، تُعنى بتطوير وإنتاج محتوى بصري بمستوى عالمي، يتجاوز الحدود الثقافية والجغرافية، ويترك أثرًا لدى مختلف الثقافات والأجيال.
          </p>
          <p className={`mt-4 text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] max-w-[64ch] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
            وانطلاقًا من شغفها بسرد القصص الأصيلة والتميز السينمائي، رسخت الشركة مكانتها كشريك إبداعي موثوق به لشبكات البث، والمؤسسات الثقافية، والجهات الحكومية، والمنظمات الدولية، التي تبحث عن إنتاجات مؤثرة، آسرة، وذات قيمة استثنائية.
          </p>
          <p className={`mt-4 text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] max-w-[64ch] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv>
            وعلى مدار أكثر من عقد، نجحت Spirit Media Production في تحويل الأفكار المعقدة، والسرديات التاريخية، والتجارب الإنسانية إلى أعمال بصرية آسرة، تجمع بين الرؤية الفنية وأعلى معايير الإنتاج العالمية. ونتعامل مع كل مشروع من خلال بحث دقيق، وحرفية سينمائية رفيعة، والتزام راسخ بالأصالة والمصداقية.
          </p>
          <p className={`mt-4 text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] max-w-[64ch] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[240ms]`} data-rv>
            ومن الأفلام الوثائقية والإنتاجات التلفزيونية ذات المستوى الرفيع، إلى الحملات الإعلانية، والفعاليات الحية، والمحتوى المخصص للعلامات التجارية، والإعلام الرقمي؛ تتميز أعمالنا بسرد استثنائي للقصص، ودقة تقنية عالية، وهوية بصرية قوية ومؤثرة.
          </p>
        </div>
      </div>
      <div className={`sticky top-[110px] max-[900px]:relative max-[900px]:top-0 max-[900px]:order-[-1] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv>
        <div className="reel-frame is-drive group relative aspect-[16/9] cursor-pointer overflow-hidden bg-black [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0 after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(180deg,rgba(0,0,0,0)_50%,rgba(0,0,0,.65))] [.playing&]:after:opacity-0 max-[900px]:aspect-[5/4]" role="button" tabIndex="0" aria-label="Play the showreel" data-embed="https://drive.google.com/file/d/1DTrPXx-_U_aVDeWHiOchvrIFyH_ulm0p/preview">
          <Image quality={90} fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover transition-transform duration-[1400ms] ease-home" src="/assets/img/home/reel-collage.webp" alt="" />
          <span className="absolute start-0 top-0 z-[2] h-1 w-16 bg-red">
          </span>
          <span className="absolute start-0 top-0 z-[2] h-16 w-1 bg-red">
          </span>
          <span className="absolute inset-0 z-[2] m-auto grid aspect-square w-[clamp(72px,9vw,108px)] place-items-center [.playing_&]:hidden" aria-hidden="true">
            <span className="absolute inset-0 rotate-45 border-[1.5px] border-[rgba(244,241,234,.85)] transition-[transform,border-color] duration-[600ms] ease-home before:absolute before:inset-[-14px] before:border before:border-[rgba(196,16,29,.6)] before:content-[''] before:animate-halo group-hover:rotate-[225deg] group-hover:border-red">
            </span>
            <svg className="w-[26%] fill-paper ms-[6%] rtl:ms-0 rtl:me-[6%] rtl:[transform:scaleX(-1)]" viewBox="0 0 24 24">
              <path d="M7 4v16l13-8z" />
            </svg>
          </span>
          <span className={`absolute start-5 bottom-4 z-[2] text-paper [.playing_&]:hidden font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal]`}>
            <span data-l="en">
              Showreel
            </span>
            <span data-l="ar">
              الشوريل
            </span>
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 text-mute">
          <span className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] text-paper`}>
            <span data-l="en">
              Spirit Media Production — Showreel
            </span>
            <span data-l="ar">
              سبريت للإنتاج الفني — الشوريل
            </span>
          </span>
        </div>
      </div>
    </div>
  </div>
</section>
<section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden border-t border-line`} id="what">
  <figure className="absolute inset-e-0 top-0 z-0 m-0 aspect-21/9 w-[min(54%,820px)] [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] mask-[linear-gradient(to_left,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_left,#000_55%,transparent)] after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(0deg,var(--color-ink)_0%,transparent_45%)] rtl:[clip-path:polygon(0_0,82%_0,100%_100%,0_100%)] rtl:[mask-image:linear-gradient(to_right,#000_55%,transparent)] rtl:[-webkit-mask-image:linear-gradient(to_right,#000_55%,transparent)] max-[900px]:relative max-[900px]:mt-[calc(-1*var(--sec))] max-[900px]:mb-[-10%] max-[900px]:w-full max-[900px]:[clip-path:none]! max-[900px]:[mask-image:linear-gradient(to_bottom,#000_60%,transparent)]! max-[900px]:[-webkit-mask-image:linear-gradient(to_bottom,#000_60%,transparent)]!" aria-hidden="true">
    <Image quality={90} fill sizes="(max-width: 900px) 100vw, 54vw" className="object-cover opacity-90" src="/assets/img/home/studio-band.webp" alt="" />
  </figure>
  <div className={`mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))] relative z-1`}>
    <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv>
      <span data-l="en">
        02 — What We Do
      </span>
      <span data-l="ar">
        ٠٢ — ماذا نقدم
      </span>
    </div>
    <div className={`relative ps-[clamp(18px,2vw,28px)] before:absolute before:inset-y-[.12em] before:start-0 before:w-1 before:content-[""] before:bg-gradient-to-b before:from-red before:to-red-deep before:[clip-path:polygon(0_0,100%_6px,100%_100%,0_calc(100%-6px))] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
      <h2 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3] text-h2 [&_[data-l]>span]:block`}>
        <span data-l="en">
          <span className="font-[250] rtl:font-[300]">
            Three
          </span>
          <span className="text-red">
            Practices
          </span>
        </span>
        <span data-l="ar">
          <span className="font-[250] rtl:font-[300]">
            ثلاثة
          </span>
          <span className="text-red">
            مجالات عمل
          </span>
        </span>
      </h2>
    </div>
    <div className="mt-[clamp(48px,6vw,80px)] grid grid-cols-3 gap-[clamp(20px,2.4vw,36px)] max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1">
      <a className={`group relative flex flex-col gap-3 border-b border-line pb-7 after:absolute after:start-0 after:-bottom-px after:h-0.5 after:w-0 after:bg-red after:transition-[width] after:duration-[600ms] after:ease-home after:content-[''] hover:after:w-full opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} href={`/${lang}/work#band-full`} data-rv>
        <figure className="relative m-0 mb-2.5 aspect-[16/10] overflow-hidden bg-ink-3 [clip-path:polygon(0_0,100%_0,100%_86%,88%_100%,0_100%)]">
          <Image quality={90} fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/01-full.webp" alt="" />
        </figure>
        <span className="font-[Archivo,system-ui,sans-serif] text-[.9rem] font-bold tracking-[.12em] text-red [font-stretch:125%]">
          01
        </span>
        <h3 className="font-display text-[clamp(1.15rem,1.6vw,1.4rem)] font-bold leading-[1.25] [font-stretch:112%] rtl:font-ar rtl:text-[clamp(1.25rem,1.8vw,1.5rem)] rtl:leading-[1.5] rtl:[font-stretch:normal]">
          <span data-l="en">
            Full Production 
            &amp;
             Execution
          </span>
          <span data-l="ar">
            الإنتاج والتنفيذ الكامل
          </span>
        </h3>
        <p className="text-gold text-[.95rem]">
          <span data-l="en">
            End-to-End Production Services
          </span>
          <span data-l="ar">
            إنتاج وتنفيذ متكامل
          </span>
        </p>
        <p className={`text-mute max-w-[62ch]`}>
          <span data-l="en">
            We manage the entire project from concept to final delivery, including planning, pre-production, filming, crew and equipment management, and full supervision across every stage of production.
          </span>
          <span data-l="ar">
            نتولى المشروع بالكامل من الفكرة وحتى التسليم النهائي، بما يشمل التخطيط، والـPre-production، والتصوير، وإدارة الطاقم والمعدات، والإشراف على جميع مراحل التنفيذ.
          </span>
        </p>
        <span className={`mt-auto pt-2 text-red-tx font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal]`}>
          <span data-l="en">
            View the work
          </span>
          <span data-l="ar">
            شاهد الأعمال
          </span>
          <i className="rtl:inline-block rtl:[transform:scaleX(-1)]" aria-hidden="true">
            →
          </i>
        </span>
      </a>
      <a className={`group relative flex flex-col gap-3 border-b border-line pb-7 after:absolute after:start-0 after:-bottom-px after:h-0.5 after:w-0 after:bg-red after:transition-[width] after:duration-[600ms] after:ease-home after:content-[''] hover:after:w-full opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} href={`/${lang}/work#band-post`} data-rv>
        <figure className="relative m-0 mb-2.5 aspect-[16/10] overflow-hidden bg-ink-3 [clip-path:polygon(0_0,100%_0,100%_86%,88%_100%,0_100%)]">
          <Image quality={90} fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/02-post.webp" alt="" />
        </figure>
        <span className="font-[Archivo,system-ui,sans-serif] text-[.9rem] font-bold tracking-[.12em] text-red [font-stretch:125%]">
          02
        </span>
        <h3 className="font-display text-[clamp(1.15rem,1.6vw,1.4rem)] font-bold leading-[1.25] [font-stretch:112%] rtl:font-ar rtl:text-[clamp(1.25rem,1.8vw,1.5rem)] rtl:leading-[1.5] rtl:[font-stretch:normal]">
          <span data-l="en">
            Post Production 
            &amp;
             Creative Solutions
          </span>
          <span data-l="ar">
            ما بعد الإنتاج والحلول الإبداعية
          </span>
        </h3>
        <p className="text-gold text-[.95rem]">
          <span data-l="en">
            From Raw Footage to Powerful Stories.
          </span>
          <span data-l="ar">
            من المادة الخام إلى قصص مؤثرة.
          </span>
        </p>
        <p className={`text-mute max-w-[62ch]`}>
          <span data-l="en">
            The creative process doesn’t end when filming wraps. We manage every stage of post-production and creative development — editing, colour, motion graphics, visual effects, sound design and final mastering — turning raw footage into polished content ready for delivery across platforms.
          </span>
          <span data-l="ar">
            لا تتوقف عملية صناعة المحتوى بانتهاء التصوير. ندير جميع مراحل ما بعد الإنتاج والحلول الإبداعية — المونتاج، وتصحيح الألوان، والرسوم المتحركة، والمؤثرات البصرية، وتصميم ومزج الصوت، والمعالجة النهائية — لتحويل المادة المصورة إلى محتوى متكامل جاهز للعرض على مختلف المنصات.
          </span>
        </p>
        <span className={`mt-auto pt-2 text-red-tx font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal]`}>
          <span data-l="en">
            View the work
          </span>
          <span data-l="ar">
            شاهد الأعمال
          </span>
          <i className="rtl:inline-block rtl:[transform:scaleX(-1)]" aria-hidden="true">
            →
          </i>
        </span>
      </a>
      <a className={`group relative flex flex-col gap-3 border-b border-line pb-7 after:absolute after:start-0 after:-bottom-px after:h-0.5 after:w-0 after:bg-red after:transition-[width] after:duration-[600ms] after:ease-home after:content-[''] hover:after:w-full opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} href={`/${lang}/work#band-support`} data-rv>
        <figure className="relative m-0 mb-2.5 aspect-16/10 overflow-hidden bg-ink-3 [clip-path:polygon(0_0,100%_0,100%_86%,88%_100%,0_100%)]">
          <Image quality={90} fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/01-full.webp" alt="" />
        </figure>
        <span className="font-[Archivo,system-ui,sans-serif] text-[.9rem] font-bold tracking-[.12em] text-red [font-stretch:125%]">
          03
        </span>
        <h3 className="font-display text-[clamp(1.15rem,1.6vw,1.4rem)] font-bold leading-[1.25] [font-stretch:112%] rtl:font-ar rtl:text-[clamp(1.25rem,1.8vw,1.5rem)] rtl:leading-[1.5] rtl:[font-stretch:normal]">
          <span data-l="en">
            Production Support 
            &amp;
             Logistics
          </span>
          <span data-l="ar">
            المشاركة في التنفيذ والخدمات اللوجستية
          </span>
        </h3>
        <p className="text-gold text-[.95rem]">
          <span data-l="en">
            Seamless Support. Efficient Execution.
          </span>
          <span data-l="ar">
            دعم سلس وتنفيذ فعّال.
          </span>
        </p>
        <p className={`text-mute max-w-[62ch]`}>
          <span data-l="en">
            We provide comprehensive production support and logistics tailored to each project’s needs. From professional crews, equipment and locations to permits, transportation, coordination and on-ground services, we make sure every part of a production runs smoothly and on schedule.
          </span>
          <span data-l="ar">
            نوفر دعمًا إنتاجيًا ولوجستيًا متكاملًا وفقًا لاحتياجات كل مشروع، بدءًا من توفير الطواقم والمعدات والمواقع، وصولًا إلى التصاريح والنقل والتنسيق والخدمات الميدانية، لضمان تنفيذ سلس واحترافي وفق الجدول الزمني المحدد.
          </span>
        </p>
        <span className={`mt-auto pt-2 text-red-tx font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal]`}>
          <span data-l="en">
            View the work
          </span>
          <span data-l="ar">
            شاهد الأعمال
          </span>
          <i className="rtl:inline-block rtl:[transform:scaleX(-1)]" aria-hidden="true">
            →
          </i>
        </span>
      </a>
    </div>
  </div>
</section>
<section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden border-t border-line`} id="leadership">
  <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
    <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv>
      <span data-l="en">
        03 — Leadership
      </span>
      <span data-l="ar">
        ٠٣ — القيادة
      </span>
    </div>
    <div className="mt-6 grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center gap-[clamp(36px,6vw,96px)] max-[900px]:grid-cols-1">
      <div className="opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none" data-rv>
        <div className={`relative ps-[clamp(18px,2vw,28px)] before:absolute before:inset-y-[.12em] before:start-0 before:w-1 before:content-[""] before:bg-gradient-to-b before:from-red before:to-red-deep before:[clip-path:polygon(0_0,100%_6px,100%_100%,0_calc(100%-6px))]`}>
          <h2 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3] text-h2 [&_[data-l]>span]:block`}>
            <span data-l="en">
              <span className="font-[250] rtl:font-[300]">
                Omar Ahmed
              </span>
              <span className="text-red">
                Khodier
              </span>
            </span>
            <span data-l="ar">
              <span className="font-[250] rtl:font-[300]">
                عمر أحمد
              </span>
              <span className="text-red">
                خضير
              </span>
            </span>
          </h2>
        </div>
        <p className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] mt-[22px] mb-[26px] text-gold`}>
          <span data-l="en">
            Founder · Producer · Director · Editor
          </span>
          <span data-l="ar">
            المؤسس · منتج · مخرج · مونتير
          </span>
        </p>
        <blockquote className="m-0 mb-[26px] max-w-[40ch] border-s-2 border-red ps-[22px] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.6] text-paper rtl:leading-[1.9]">
          <q data-l="en">
            We don't just tell stories. We create visual work with soul — preserving identity and giving every story a life beyond the screen.
          </q>
          <q data-l="ar">
            نحن لا نكتفي بسرد القصص، بل نصنع أعمالًا بصرية تنبض بالروح، وتحافظ على الهوية، وتمنح كل قصة حياة تتجاوز حدود الشاشة.
          </q>
        </blockquote>
        <p className="max-w-[56ch] text-mute" data-l="en">
          Omar Ahmed Khodier, professionally known as Omar Khodier, is an Egyptian producer, director, editor, and filmmaker based in the Arab Republic of Egypt. He graduated from the Higher Institute of Cinema in 2012, majoring in Film Editing, earning a Very Good grade with Honors.
        </p>
        <p className="max-w-[56ch] text-mute" data-l="ar">
          عمر أحمد خضير، المعروف فنيًا باسم عمر خضير، هو منتج ومخرج ومونتير وصانع أفلام مصري، يقيم في جمهورية مصر العربية. تخرج في المعهد العالي للسينما عام 2012 من قسم المونتاج بتقدير جيد جدًا مع مرتبة الشرف.
        </p>
        <a className={`group relative isolate mt-9 inline-flex items-center gap-4 overflow-hidden border-[1.5px] border-red px-[26px] py-4 font-display text-[.78rem] font-semibold uppercase tracking-[.2em] text-paper transition-colors duration-300 hover:text-paper rtl:font-ar rtl:text-base rtl:tracking-normal before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-red before:transition-transform before:duration-500 before:ease-home before:content-[""] hover:before:scale-x-100 rtl:before:origin-right`} href={`/${lang}/about-ceo`}>
          <span data-l="en">
            Full Biography
          </span>
          <span data-l="ar">
            السيرة الكاملة
          </span>
          <svg className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.8] transition-transform duration-300 ease-home group-hover:translate-x-1 rtl:scale-x-[-1] rtl:group-hover:translate-x-1" viewBox="0 0 24 24">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
      <figure className={`relative m-0 aspect-[4/5] overflow-hidden max-[900px]:order-[-1] max-[900px]:max-w-[520px] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
        <Image quality={90} fill sizes="(max-width: 900px) 92vw, 42vw" className="object-cover" src="/assets/img/ceo-portrait.webp" alt={lang === 'ar' ? 'عمر أحمد خضير، مؤسس سبريت للإنتاج الفني' : 'Omar Ahmed Khodier, founder of Spirit Media Production'} />
      </figure>
    </div>
  </div>
</section>
<section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden border-t border-line`} id="partners">
  <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
    <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv>
      <span data-l="en">
        04 — Collaborations
      </span>
      <span data-l="ar">
        ٠٤ — شركاء النجاح
      </span>
    </div>
    <div className={`relative ps-[clamp(18px,2vw,28px)] before:absolute before:inset-y-[.12em] before:start-0 before:w-1 before:content-[""] before:bg-gradient-to-b before:from-red before:to-red-deep before:[clip-path:polygon(0_0,100%_6px,100%_100%,0_calc(100%-6px))] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
      <h2 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:125%] rtl:font-ar rtl:font-bold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] rtl:leading-[1.3] text-h2 [&_[data-l]>span]:block`}>
        <span data-l="en">
          <span className="font-[250] rtl:font-[300]">
            Trusted
          </span>
          <span className="text-red">
            By
          </span>
        </span>
        <span data-l="ar">
          <span className="font-[250] rtl:font-[300]">
            تعاونّا
          </span>
          <span className="text-red">
            مع
          </span>
        </span>
      </h2>
    </div>
    <div className="mt-[clamp(48px,6vw,80px)] grid grid-cols-4 border-t border-line max-[1100px]:grid-cols-2">
      <div className={`relative border-b border-line px-5 py-[clamp(28px,3vw,44px)] font-display text-[clamp(.95rem,1.3vw,1.15rem)] font-semibold uppercase tracking-[.04em] [font-stretch:118%] transition-colors duration-[400ms] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[clamp(1.05rem,1.5vw,1.3rem)] rtl:[font-stretch:normal] before:absolute before:start-5 before:top-0 before:h-0.5 before:w-6 before:bg-red before:transition-[width] before:duration-500 before:ease-home before:content-[""] hover:before:w-14 after:absolute after:end-0 after:top-1/4 after:bottom-1/4 after:w-px after:bg-line after:content-[""] [&:nth-child(4n)]:after:hidden max-[1100px]:after:hidden max-[700px]:px-3 max-[700px]:text-[clamp(.78rem,3.6vw,.95rem)] max-[700px]:[hyphens:auto] max-[700px]:[overflow-wrap:anywhere] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} data-rv>
        <span data-l="en">
          Al Jazeera Documentary
        </span>
        <span data-l="ar">
          الجزيرة الوثائقية
        </span>
      </div>
      <div className={`relative border-b border-line px-5 py-[clamp(28px,3vw,44px)] font-display text-[clamp(.95rem,1.3vw,1.15rem)] font-semibold uppercase tracking-[.04em] [font-stretch:118%] transition-colors duration-[400ms] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[clamp(1.05rem,1.5vw,1.3rem)] rtl:[font-stretch:normal] before:absolute before:start-5 before:top-0 before:h-0.5 before:w-6 before:bg-red before:transition-[width] before:duration-500 before:ease-home before:content-[""] hover:before:w-14 after:absolute after:end-0 after:top-1/4 after:bottom-1/4 after:w-px after:bg-line after:content-[""] [&:nth-child(4n)]:after:hidden max-[1100px]:after:hidden max-[700px]:px-3 max-[700px]:text-[clamp(.78rem,3.6vw,.95rem)] max-[700px]:[hyphens:auto] max-[700px]:[overflow-wrap:anywhere] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
        <span data-l="en">
          Al Jazeera English
        </span>
        <span data-l="ar">
          الجزيرة الإنجليزية
        </span>
      </div>
      <div className={`relative border-b border-line px-5 py-[clamp(28px,3vw,44px)] font-display text-[clamp(.95rem,1.3vw,1.15rem)] font-semibold uppercase tracking-[.04em] [font-stretch:118%] transition-colors duration-[400ms] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[clamp(1.05rem,1.5vw,1.3rem)] rtl:[font-stretch:normal] before:absolute before:start-5 before:top-0 before:h-0.5 before:w-6 before:bg-red before:transition-[width] before:duration-500 before:ease-home before:content-[""] hover:before:w-14 after:absolute after:end-0 after:top-1/4 after:bottom-1/4 after:w-px after:bg-line after:content-[""] [&:nth-child(4n)]:after:hidden max-[1100px]:after:hidden max-[700px]:px-3 max-[700px]:text-[clamp(.78rem,3.6vw,.95rem)] max-[700px]:[hyphens:auto] max-[700px]:[overflow-wrap:anywhere] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv>
        <span data-l="en">
          Qatar Museums
        </span>
        <span data-l="ar">
          متاحف قطر
        </span>
      </div>
      <div className={`relative border-b border-line px-5 py-[clamp(28px,3vw,44px)] font-display text-[clamp(.95rem,1.3vw,1.15rem)] font-semibold uppercase tracking-[.04em] [font-stretch:118%] transition-colors duration-[400ms] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[clamp(1.05rem,1.5vw,1.3rem)] rtl:[font-stretch:normal] before:absolute before:start-5 before:top-0 before:h-0.5 before:w-6 before:bg-red before:transition-[width] before:duration-500 before:ease-home before:content-[""] hover:before:w-14 after:absolute after:end-0 after:top-1/4 after:bottom-1/4 after:w-px after:bg-line after:content-[""] [&:nth-child(4n)]:after:hidden max-[1100px]:after:hidden max-[700px]:px-3 max-[700px]:text-[clamp(.78rem,3.6vw,.95rem)] max-[700px]:[hyphens:auto] max-[700px]:[overflow-wrap:anywhere] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[240ms]`} data-rv>
        <span data-l="en">
          Qatar Charity
        </span>
        <span data-l="ar">
          قطر الخيرية
        </span>
      </div>
      <div className={`relative border-b border-line px-5 py-[clamp(28px,3vw,44px)] font-display text-[clamp(.95rem,1.3vw,1.15rem)] font-semibold uppercase tracking-[.04em] [font-stretch:118%] transition-colors duration-[400ms] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[clamp(1.05rem,1.5vw,1.3rem)] rtl:[font-stretch:normal] before:absolute before:start-5 before:top-0 before:h-0.5 before:w-6 before:bg-red before:transition-[width] before:duration-500 before:ease-home before:content-[""] hover:before:w-14 after:absolute after:end-0 after:top-1/4 after:bottom-1/4 after:w-px after:bg-line after:content-[""] [&:nth-child(4n)]:after:hidden max-[1100px]:after:hidden max-[700px]:px-3 max-[700px]:text-[clamp(.78rem,3.6vw,.95rem)] max-[700px]:[hyphens:auto] max-[700px]:[overflow-wrap:anywhere] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} data-rv>
        <span data-l="en">
          Saudi Aramco
        </span>
        <span data-l="ar">
          أرامكو السعودية
        </span>
      </div>
      <div className={`relative border-b border-line px-5 py-[clamp(28px,3vw,44px)] font-display text-[clamp(.95rem,1.3vw,1.15rem)] font-semibold uppercase tracking-[.04em] [font-stretch:118%] transition-colors duration-[400ms] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[clamp(1.05rem,1.5vw,1.3rem)] rtl:[font-stretch:normal] before:absolute before:start-5 before:top-0 before:h-0.5 before:w-6 before:bg-red before:transition-[width] before:duration-500 before:ease-home before:content-[""] hover:before:w-14 after:absolute after:end-0 after:top-1/4 after:bottom-1/4 after:w-px after:bg-line after:content-[""] [&:nth-child(4n)]:after:hidden max-[1100px]:after:hidden max-[700px]:px-3 max-[700px]:text-[clamp(.78rem,3.6vw,.95rem)] max-[700px]:[hyphens:auto] max-[700px]:[overflow-wrap:anywhere] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
        <span data-l="en">
          Orman Association
        </span>
        <span data-l="ar">
          جمعية الأورمان
        </span>
      </div>
      <div className={`relative border-b border-line px-5 py-[clamp(28px,3vw,44px)] font-display text-[clamp(.95rem,1.3vw,1.15rem)] font-semibold uppercase tracking-[.04em] [font-stretch:118%] transition-colors duration-[400ms] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[clamp(1.05rem,1.5vw,1.3rem)] rtl:[font-stretch:normal] before:absolute before:start-5 before:top-0 before:h-0.5 before:w-6 before:bg-red before:transition-[width] before:duration-500 before:ease-home before:content-[""] hover:before:w-14 after:absolute after:end-0 after:top-1/4 after:bottom-1/4 after:w-px after:bg-line after:content-[""] [&:nth-child(4n)]:after:hidden max-[1100px]:after:hidden max-[700px]:px-3 max-[700px]:text-[clamp(.78rem,3.6vw,.95rem)] max-[700px]:[hyphens:auto] max-[700px]:[overflow-wrap:anywhere] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv>
        <span data-l="en">
          Otsuka
        </span>
        <span data-l="ar">
          أوتسوكا
        </span>
      </div>
      <div className={`relative border-b border-line px-5 py-[clamp(28px,3vw,44px)] font-display text-[clamp(.95rem,1.3vw,1.15rem)] font-semibold uppercase tracking-[.04em] [font-stretch:118%] transition-colors duration-[400ms] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[clamp(1.05rem,1.5vw,1.3rem)] rtl:[font-stretch:normal] before:absolute before:start-5 before:top-0 before:h-0.5 before:w-6 before:bg-red before:transition-[width] before:duration-500 before:ease-home before:content-[""] hover:before:w-14 after:absolute after:end-0 after:top-1/4 after:bottom-1/4 after:w-px after:bg-line after:content-[""] [&:nth-child(4n)]:after:hidden max-[1100px]:after:hidden max-[700px]:px-3 max-[700px]:text-[clamp(.78rem,3.6vw,.95rem)] max-[700px]:[hyphens:auto] max-[700px]:[overflow-wrap:anywhere] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[240ms]`} data-rv>
        <span data-l="en">
          Dreamland
        </span>
        <span data-l="ar">
          دريم لاند
        </span>
      </div>
    </div>
  </div>
</section>
<section className="relative isolate flex min-h-[min(92vh,860px)] items-center overflow-hidden border-t border-line bg-[#0a0204]" id="cta">
  <Image quality={90} fill sizes="100vw" className="-z-[3] object-cover object-[right_center] rtl:[transform:scaleX(-1)]" src="/assets/img/home/crew-red.webp" alt="" />
  <div className="absolute inset-0 -z-[2] [background:linear-gradient(90deg,rgba(8,1,3,.95)_0%,rgba(8,1,3,.82)_38%,rgba(8,1,3,.25)_70%,rgba(8,1,3,.15))] rtl:[transform:scaleX(-1)] max-[900px]:[background:linear-gradient(180deg,rgba(8,1,3,.55),rgba(8,1,3,.9)_60%)] max-[900px]:[transform:none]!" aria-hidden="true">
  </div>
  <div className="absolute inset-0 -z-[2] animate-haze-slow [background:radial-gradient(45%_55%_at_80%_35%,rgba(196,16,29,.35),transparent_70%),radial-gradient(60%_50%_at_70%_100%,rgba(155,10,17,.35),transparent_70%)] rtl:[transform:scaleX(-1)]" aria-hidden="true">
  </div>
  <div className="absolute start-0 top-1/2 -z-[1] aspect-square w-[min(78vh,720px)] animate-focus [transform:translate(-58%,-50%)] rtl:[transform:translate(58%,-50%)] rtl:animate-focus-r max-[900px]:opacity-[.45]" aria-hidden="true">
    <i className="absolute inset-0 rounded-full border-2 border-[rgba(226,69,79,.55)] shadow-[0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]">
    </i>
    <i className="absolute inset-[8%] rounded-full border border-[rgba(226,69,79,.35)] shadow-[0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]">
    </i>
    <i className="absolute inset-[17%] rounded-full border-[3px] border-[rgba(196,16,29,.7)] shadow-[0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]">
    </i>
    <i className="absolute inset-[27%] rounded-full border-2 border-[rgba(226,69,79,.25)] shadow-[0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]">
    </i>
    <i className="absolute inset-[36%] rounded-full border-2 border-[rgba(255,120,120,.4)] shadow-[0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)] [background:radial-gradient(circle,rgba(196,16,29,.9),rgba(155,10,17,.45)_45%,rgba(0,0,0,.9)_70%)]">
    </i>
    <i className="absolute inset-[45%] rounded-full border-0 shadow-none [background:radial-gradient(circle_at_40%_40%,rgba(255,180,170,.6),transparent_55%)]">
    </i>
  </div>
  <div className="pointer-events-none absolute inset-[-50%] z-[1] animate-grain opacity-[.06] [background-image:var(--grain-soft)]" aria-hidden="true">
  </div>
  <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
    <div className="relative py-[clamp(88px,12vw,168px)] ps-[clamp(0px,14vw,240px)] max-[900px]:ps-0">
      <p className={`font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-[22px] text-red-tx`} data-rv>
        <span data-l="en">
          Your Story Deserves to Be Told
        </span>
        <span data-l="ar">
          قصتك تستحق أن تُروى
        </span>
      </p>
      <h2 className={`max-w-[16ch] font-display text-h2-cta font-bold uppercase [font-stretch:85%] [&_em]:not-italic [&_em]:text-red rtl:font-ar rtl:normal-case rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
        <span data-l="en">
          And it deserves to be told the way it truly deserves
          <em>
            .
          </em>
        </span>
        <span data-l="ar">
          وتستحق أن تُحكى بالأسلوب الذي يليق بها حقًا
          <em>
            .
          </em>
        </span>
      </h2>
      <div className={`mt-[30px] mb-6 h-0.5 w-16 bg-red transition-[width] duration-500 ease-home opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv>
      </div>
      <p className={`max-w-[52ch] text-[rgba(244,241,234,.78)] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-l="en" data-rv>
        We tell stories through a lens that makes a difference, turning ideas into inspiring cinematic and documentary work that leaves a lasting impression on its audience.
      </p>
      <p className={`max-w-[52ch] text-[rgba(244,241,234,.78)] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-l="ar" data-rv>
        نحن نروي القصص من خلال عدسة تصنع الفارق؛ لنحوّل الأفكار إلى أعمال سينمائية ووثائقية ملهمة تترك أثرًا خالدًا في وجدان الجمهور.
      </p>
      <a className={`group relative isolate mt-9 inline-flex items-center gap-4 overflow-hidden border-[1.5px] border-red px-[26px] py-4 font-display text-[.78rem] font-semibold uppercase tracking-[.2em] text-paper transition-colors duration-300 hover:text-paper rtl:font-ar rtl:text-base rtl:tracking-normal before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-red before:transition-transform before:duration-500 before:ease-home before:content-[""] hover:before:scale-x-100 rtl:before:origin-right opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[240ms]`} href={`/${lang}/contact`} data-rv>
        <span data-l="en">
          Contact Us
        </span>
        <span data-l="ar">
          تواصل معنا
        </span>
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

export function AboutSprite() {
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
