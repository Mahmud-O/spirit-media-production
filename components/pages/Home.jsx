export default function HomeMain({ lang }) {
  return (
    <>
      <main id="top">
<section className="hero">
  <div className="hero-bg" aria-hidden="true">
    {/* The looping hero film was never delivered; until it is, the approved
        poster stands in as the still (no 404s for missing video files). */}
    <img className="hero-still" src="/assets/img/home/hero-poster.webp" alt="" fetchPriority="high" decoding="async" />
  </div>
  <div className="scrim" aria-hidden="true">
  </div>
  <svg className="hero-lines" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="gR2" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#C4101D" />
        <stop offset=".6" stopColor="#7a0a12" />
        <stop offset="1" stopColor="#7a0a12" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="gG" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#E3A24A" stopOpacity="0" />
        <stop offset=".5" stopColor="#F2C27A" />
        <stop offset="1" stopColor="#E3A24A" stopOpacity="0" />
      </linearGradient>
    </defs>
    <polygon className="blade b3" points="-60,-40 360,-40 -60,250" fill="url(#gR2)" opacity=".55" />
    <polygon className="blade b2" points="1660,690 1660,940 1300,940" fill="url(#gR2)" opacity=".6" />
    <polyline className="edge" points="-60,258 368,-40" fill="none" stroke="url(#gG)" strokeWidth="1.4" />
    <polyline className="edge" points="1660,682 1292,940" fill="none" stroke="url(#gG)" strokeWidth="1.4" />
  </svg>
  <div className="vig" aria-hidden="true">
  </div>
  <div className="grain" aria-hidden="true">
  </div>
  <div className="frame">
    <span className="corner c-tr">
    </span>
    <span className="corner c-bl">
    </span>
    <div className="frame-meta lab">
      <span data-l="en">
        Est. 2014
      </span>
      <span data-l="ar">
        تأسست 2014
      </span>
      <i>
      </i>
      <span data-l="en">
        Cairo, Egypt
      </span>
      <span data-l="ar">
        القاهرة، مصر
      </span>
    </div>
    <h1 className="disp h1">
      <span data-l="en">
        <span>
          Spirit Media
        </span>
        <span className="ln2">
          Production
        </span>
      </span>
      <span data-l="ar">
        <span>
          سبريت
        </span>
        <span className="ln2">
          للإنتاج الفني
        </span>
      </span>
    </h1>
    <div className="frame-rule">
    </div>
    <p className="tagline">
      <span data-l="en">
        Where Stories Become Legacy
      </span>
      <span data-l="ar">
        حين تتحول القصص إلى إرث
      </span>
    </p>
  </div>
  <button className="cue" type="button" data-scroll="#about" aria-label="Scroll down">
    <span className="lab">
      <span data-l="en">
        Scroll
      </span>
      <span data-l="ar">
        انزل
      </span>
    </span>
    <span className="line" aria-hidden="true">
    </span>
  </button>
</section>
<section className="sec relative !py-[var(--sec)] overflow-hidden" id="about">
  <div className="wrap w-[var(--wrap)] !mx-auto">
    <div className="tag lab rv flex items-center gap-[14px] text-[var(--red-tx)] !mb-7">
      <span data-l="en">
        01 — About
      </span>
      <span data-l="ar">
        ٠١ — من نحن
      </span>
    </div>
    <div className="bts-head hblock rv d1 relative !ps-[clamp(18px,2vw,28px)]">
      <h2 className="disp h2">
        <span data-l="en">
          <span>
            Beyond
          </span>
          <span className="thin">
            the Story
          </span>
        </span>
        <span data-l="ar">
          <span>
            ما وراء
          </span>
          <span className="thin">
            القصة
          </span>
        </span>
      </h2>
      <p className="bts-sub">
        <span data-l="en">
          Crafting Stories. Preserving Legacy.
        </span>
        <span data-l="ar">
          نصوغ القصص. ونحفظ الإرث.
        </span>
      </p>
    </div>
    <div className="bts-grid">
      <div className="bts-text">
        <div data-l="en">
          <p className="lead rv">
            Founded in 2014 by producer and director 
            <a href={`/${lang}/about-ceo`}>
              Omar Ahmed Khodier
            </a>
            , Spirit Media Production is an independent premium media production company dedicated to developing and producing world-class visual content that resonates across cultures and generations.
          </p>
          <p className="body rv d1">
            Driven by a passion for authentic storytelling and cinematic excellence, the company has established itself as a trusted creative partner for broadcasters, cultural institutions, government entities, and international organizations seeking compelling, high-impact productions.
          </p>
          <p className="body rv d2">
            For more than a decade, Spirit Media Production has transformed complex ideas, historical narratives, and human experiences into visually captivating productions that combine artistic vision with the highest international production standards. Every project is approached with meticulous research, cinematic craftsmanship, and an unwavering commitment to authenticity.
          </p>
          <p className="body rv d3">
            From award-caliber documentaries and television productions to commercial campaigns, live events, branded content, and digital media, our work is distinguished by exceptional storytelling, technical precision, and powerful visual identity.
          </p>
        </div>
        <div data-l="ar">
          <p className="lead rv">
            تأسست Spirit Media Production عام 2014 على يد المنتج والمخرج 
            <a href={`/${lang}/about-ceo`}>
              عمر أحمد خضير
            </a>
            ، وهي شركة مستقلة متخصصة في الإنتاج الإعلامي الراقي، تُعنى بتطوير وإنتاج محتوى بصري بمستوى عالمي، يتجاوز الحدود الثقافية والجغرافية، ويترك أثرًا لدى مختلف الثقافات والأجيال.
          </p>
          <p className="body rv d1">
            وانطلاقًا من شغفها بسرد القصص الأصيلة والتميز السينمائي، رسخت الشركة مكانتها كشريك إبداعي موثوق به لشبكات البث، والمؤسسات الثقافية، والجهات الحكومية، والمنظمات الدولية، التي تبحث عن إنتاجات مؤثرة، آسرة، وذات قيمة استثنائية.
          </p>
          <p className="body rv d2">
            وعلى مدار أكثر من عقد، نجحت Spirit Media Production في تحويل الأفكار المعقدة، والسرديات التاريخية، والتجارب الإنسانية إلى أعمال بصرية آسرة، تجمع بين الرؤية الفنية وأعلى معايير الإنتاج العالمية. ونتعامل مع كل مشروع من خلال بحث دقيق، وحرفية سينمائية رفيعة، والتزام راسخ بالأصالة والمصداقية.
          </p>
          <p className="body rv d3">
            ومن الأفلام الوثائقية والإنتاجات التلفزيونية ذات المستوى الرفيع، إلى الحملات الإعلانية، والفعاليات الحية، والمحتوى المخصص للعلامات التجارية، والإعلام الرقمي؛ تتميز أعمالنا بسرد استثنائي للقصص، ودقة تقنية عالية، وهوية بصرية قوية ومؤثرة.
          </p>
        </div>
      </div>
      <div className="reel rv d2">
        <div className="reel-frame is-drive playing" role="button" tabIndex="0" aria-label="Play the showreel">
          <img src="/assets/img/home/reel-collage.webp" width="623" height="350" alt="" />
          <span className="edge-tl">
          </span>
          <span className="edge-tl2">
          </span>
          <span className="play" aria-hidden="true">
            <span className="play-ring">
            </span>
            <svg viewBox="0 0 24 24">
              <path d="M7 4v16l13-8z" />
            </svg>
          </span>
          <span className="reel-cap lab">
            <span data-l="en">
              Showreel
            </span>
            <span data-l="ar">
              الشوريل
            </span>
          </span>
          <iframe src="https://drive.google.com/file/d/1DTrPXx-_U_aVDeWHiOchvrIFyH_ulm0p/preview" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen title="Spirit Media Production — Showreel" loading="eager" style={{ opacity: 1 }}>
          </iframe>
        </div>
        <div className="reel-meta">
          <span className="lab">
            <span data-l="en">
              Spirit Media Production — Showreel
            </span>
            <span data-l="ar">
              سبريت للإنتاج الفني — الشوريل
            </span>
          </span>
          <a className="lab reel-open" href="https://drive.google.com/file/d/1DTrPXx-_U_aVDeWHiOchvrIFyH_ulm0p/view?usp=sharing" target="_blank" rel="noopener">
            <span data-l="en">
              Open in new tab ↗
            </span>
            <span data-l="ar">
              افتح في تبويب جديد ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="sec relative !py-[var(--sec)] overflow-hidden has-corner" id="dna">
  <figure className="corner-img" aria-hidden="true">
    <img src="/assets/img/home/dna.webp" alt="" loading="lazy" decoding="async" />
    <span className="cut">
    </span>
  </figure>
  <div className="wrap w-[var(--wrap)] !mx-auto">
    <div className="tag lab rv flex items-center gap-[14px] text-[var(--red-tx)] !mb-7">
      <span data-l="en">
        02 — Our Creative DNA
      </span>
      <span data-l="ar">
        ٠٢ — جوهرنا الإبداعي
      </span>
    </div>
    <div className="dna-head">
      <div className="hblock rv d1 relative !ps-[clamp(18px,2vw,28px)]">
        <h2 className="disp h2">
          <span data-l="en">
            <span className="thin">
              Our Creative
            </span>
            <span className="red">
              DNA
            </span>
          </span>
          <span data-l="ar">
            <span className="thin">
              جوهرنا
            </span>
            <span className="red">
              الإبداعي
            </span>
          </span>
        </h2>
        <p className="lead intro !mt-[22px]" data-l="en">
          We believe every story has value worth telling — which is why we turn ideas into visual work that touches emotions, preserves history, and inspires the future.
        </p>
        <p className="lead intro !mt-[22px]" data-l="ar">
          نؤمن بأن لكل قصة قيمة تستحق أن تُروى، ولهذا نحوّل الأفكار إلى أعمال بصرية تلامس المشاعر، وتحفظ التاريخ، وتُلهم المستقبل.
        </p>
      </div>
      <div className="emblem rv d2" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <g fill="none" stroke="#F4F1EA" strokeWidth="1.2" opacity=".9">
            <circle cx="100" cy="100" r="92" strokeDasharray="2 6" />
            <circle cx="100" cy="100" r="74" />
          </g>
          <path d="M100 8v20M100 172v20M8 100h20M172 100h20" stroke="#C4101D" strokeWidth="2" />
          <path d="M34 100c18-28 42-40 66-40s48 12 66 40c-18 28-42 40-66 40s-48-12-66-40Z" fill="none" stroke="#F4F1EA" strokeWidth="1.8" />
          <circle cx="100" cy="100" r="25" fill="#C4101D" />
          <circle cx="100" cy="100" r="11" fill="#0B0B0C" />
          <circle cx="93" cy="93" r="4" fill="#F4F1EA" />
        </svg>
      </div>
    </div>
    <div className="vm">
      <div className="vm-item rv">
        <svg className="ico">
          <use href="#i-eye" />
        </svg>
        <div>
          <h3 className="disp">
            <span data-l="en">
              <span className="thin">
                Our 
              </span>
              <b>
                Vision
              </b>
            </span>
            <span data-l="ar">
              <b>
                رؤيتنا
              </b>
            </span>
          </h3>
          <p className="body" data-l="en">
            To become one of the Middle East's most respected independent production companies, recognized globally for producing cinematic content that celebrates culture, preserves heritage, and elevates Arab storytelling to international audiences.
          </p>
          <p className="body" data-l="ar">
            أن نصبح واحدة من أكثر شركات الإنتاج المستقلة احترامًا في الشرق الأوسط، وأن نحظى باعتراف عالمي بإنتاج محتوى سينمائي يحتفي بالثقافة، ويحافظ على التراث، ويرتقي بسرد القصص العربية إلى الجماهير العالمية.
          </p>
        </div>
      </div>
      <div className="vm-item rv d1">
        <svg className="ico">
          <use href="#i-target" />
        </svg>
        <div>
          <h3 className="disp">
            <span data-l="en">
              <span className="thin">
                Our 
              </span>
              <b>
                Mission
              </b>
            </span>
            <span data-l="ar">
              <b>
                رسالتنا
              </b>
            </span>
          </h3>
          <p className="body" data-l="en">
            To create exceptional visual experiences through innovative filmmaking, strategic creativity, and uncompromising production quality while building meaningful partnerships with broadcasters, platforms, institutions, and brands around the world.
          </p>
          <p className="body" data-l="ar">
            تقديم تجارب بصرية استثنائية من خلال صناعة أفلام مبتكرة، وإبداع استراتيجي، وجودة إنتاجية لا تقبل التنازل، مع بناء شراكات مؤثرة مع شركات البث والمنصات والمؤسسات والعلامات التجارية حول العالم.
          </p>
        </div>
      </div>
    </div>
    <div className="sub-h rv">
      <h3 className="disp">
        <span data-l="en">
          <span className="thin">
            Our 
          </span>
          <span className="red">
            Values
          </span>
        </span>
        <span data-l="ar">
          <span className="red">
            قيمنا
          </span>
        </span>
      </h3>
    </div>
    <div className="values">
      <div className="val rv">
        <svg className="ico">
          <use href="#i-mountain" />
        </svg>
        <h4>
          <span data-l="en">
            Authenticity
          </span>
          <span data-l="ar">
            الأصالة
          </span>
        </h4>
        <div className="rule">
        </div>
        <p data-l="en">
          We tell genuine stories with honesty, integrity, and cultural respect.
        </p>
        <p data-l="ar">
          نروي قصصًا حقيقية بصدق ونزاهة واحترام للثقافة.
        </p>
      </div>
      <div className="val rv d1">
        <svg className="ico">
          <use href="#i-star" />
        </svg>
        <h4>
          <span data-l="en">
            Excellence
          </span>
          <span data-l="ar">
            التميز
          </span>
        </h4>
        <div className="rule">
        </div>
        <p data-l="en">
          Every frame reflects our commitment to the highest creative and technical standards.
        </p>
        <p data-l="ar">
          تعكس كل لقطة التزامنا بأعلى المعايير الإبداعية والتقنية.
        </p>
      </div>
      <div className="val rv d2">
        <svg className="ico">
          <use href="#i-bulb" />
        </svg>
        <h4>
          <span data-l="en">
            Innovation
          </span>
          <span data-l="ar">
            الابتكار
          </span>
        </h4>
        <div className="rule">
        </div>
        <p data-l="en">
          We embrace new technologies and modern production methodologies without compromising artistic integrity.
        </p>
        <p data-l="ar">
          نتبنى أحدث التقنيات ومنهجيات الإنتاج الحديثة دون المساس بالنزاهة الفنية.
        </p>
      </div>
      <div className="val rv d3">
        <svg className="ico">
          <use href="#i-people" />
        </svg>
        <h4>
          <span data-l="en">
            Collaboration
          </span>
          <span data-l="ar">
            التعاون
          </span>
        </h4>
        <div className="rule">
        </div>
        <p data-l="en">
          We believe remarkable productions are created through strong partnerships and multidisciplinary teamwork.
        </p>
        <p data-l="ar">
          نؤمن بأن الإنتاجات الاستثنائية تُصنع من خلال شراكات قوية وعمل جماعي يجمع مختلف التخصصات.
        </p>
      </div>
      <div className="val rv d4">
        <svg className="ico">
          <use href="#i-leaf" />
        </svg>
        <h4>
          <span data-l="en">
            Impact
          </span>
          <span data-l="ar">
            التأثير
          </span>
        </h4>
        <div className="rule">
        </div>
        <p data-l="en">
          We create films that inform, inspire, educate, and leave a lasting legacy.
        </p>
        <p data-l="ar">
          نصنع أفلامًا تُثري المعرفة، وتُلهم، وتُثقف، وتترك إرثًا مستدامًا.
        </p>
      </div>
    </div>
    <div className="commit rv">
      <span className="slash slash--tr" aria-hidden="true">
      </span>
      <span className="slash slash--bl" aria-hidden="true">
      </span>
      <svg className="ico">
        <use href="#i-hand" />
      </svg>
      <div>
        <h3 className="disp">
          <span data-l="en">
            <span className="thin">
              Our 
            </span>
            <span className="red">
              Commitment
            </span>
          </span>
          <span data-l="ar">
            <span className="red">
              التزامنا
            </span>
          </span>
        </h3>
        <div data-l="en">
          <p>
            At Spirit Media Production, we are committed to creating films that transcend entertainment.
          </p>
          <p>
            We produce stories that preserve heritage, amplify voices, celebrate creativity, and connect audiences through the universal language of cinema.
          </p>
          <p>
            Every project reflects our belief that exceptional filmmaking has the power to inspire dialogue, shape perspectives, and become part of cultural history.
          </p>
          <p className="sign">
            Spirit Media Production — 
            <span>
              Crafting Stories. Creating Impact. Preserving Legacy.
            </span>
          </p>
        </div>
        <div data-l="ar">
          <p>
            في سبريت للإنتاج الفني، نلتزم بصناعة أفلام تتجاوز حدود الترفيه.
          </p>
          <p>
            ننتج قصصًا تحافظ على التراث، وتمنح الأصوات مساحة للتعبير، وتحتفي بالإبداع، وتربط الجماهير من خلال اللغة العالمية للسينما.
          </p>
          <p>
            يعكس كل مشروع إيماننا بأن صناعة الأفلام الاستثنائية قادرة على إلهام الحوار، وتشكيل وجهات النظر، وأن تصبح جزءًا من التاريخ الثقافي.
          </p>
          <p className="sign">
            سبريت للإنتاج الفني — 
            <span>
              نصوغ القصص. نصنع التأثير. نحافظ على الإرث.
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="sec relative !py-[var(--sec)] overflow-hidden has-corner" id="industries">
  <figure className="corner-img" aria-hidden="true">
    <img src="/assets/img/home/industries.webp" alt="" loading="lazy" decoding="async" />
    <span className="cut">
    </span>
  </figure>
  <div className="wrap w-[var(--wrap)] !mx-auto">
    <div className="tag lab rv flex items-center gap-[14px] text-[var(--red-tx)] !mb-7">
      <span data-l="en">
        03 — Industries
      </span>
      <span data-l="ar">
        ٠٣ — القطاعات
      </span>
    </div>
    <div className="hblock rv d1 relative !ps-[clamp(18px,2vw,28px)]">
      <h2 className="disp h2">
        <span data-l="en">
          <span>
            Industries
          </span>
          <span className="red">
            We Serve
          </span>
        </span>
        <span data-l="ar">
          <span>
            القطاعات
          </span>
          <span className="red">
            التي نخدمها
          </span>
        </span>
      </h2>
      <p className="lead intro !mt-[22px]" data-l="en">
        We partner with a diverse range of industries, bringing powerful stories to the world through the universal language of cinema.
      </p>
      <p className="lead intro !mt-[22px]" data-l="ar">
        نتعاون مع مجموعة متنوعة من القطاعات، لنقدّم قصصًا مؤثرة إلى العالم من خلال اللغة العالمية للسينما.
      </p>
    </div>
    <div className="ind-grid">
      <div className="ind rv">
        <svg className="ico">
          <use href="#i-tv" />
        </svg>
        <p>
          <span data-l="en">
            Television Networks
          </span>
          <span data-l="ar">
            شبكات وقنوات التلفزيون
          </span>
        </p>
      </div>
      <div className="ind rv d1">
        <svg className="ico">
          <use href="#i-cloud" />
        </svg>
        <p>
          <span data-l="en">
            Streaming Platforms
          </span>
          <span data-l="ar">
            منصات البث الرقمي
          </span>
        </p>
      </div>
      <div className="ind rv d2">
        <svg className="ico">
          <use href="#i-gov" />
        </svg>
        <p>
          <span data-l="en">
            Government Institutions
          </span>
          <span data-l="ar">
            المؤسسات والجهات الحكومية
          </span>
        </p>
      </div>
      <div className="ind rv d3">
        <svg className="ico">
          <use href="#i-culture" />
        </svg>
        <p>
          <span data-l="en">
            Ministries of Culture 
            &amp;
             Tourism
          </span>
          <span data-l="ar">
            وزارات الثقافة والسياحة
          </span>
        </p>
      </div>
      <div className="ind rv d4">
        <svg className="ico">
          <use href="#i-museum" />
        </svg>
        <p>
          <span data-l="en">
            Museums 
            &amp;
             Cultural Organizations
          </span>
          <span data-l="ar">
            المتاحف والمؤسسات والمنظمات الثقافية
          </span>
        </p>
      </div>
      <div className="ind rv">
        <svg className="ico">
          <use href="#i-ngo" />
        </svg>
        <p>
          <span data-l="en">
            International NGOs
          </span>
          <span data-l="ar">
            المنظمات الدولية غير الحكومية
          </span>
        </p>
      </div>
      <div className="ind rv d1">
        <svg className="ico">
          <use href="#i-corp" />
        </svg>
        <p>
          <span data-l="en">
            Corporate Brands
          </span>
          <span data-l="ar">
            الشركات والعلامات التجارية
          </span>
        </p>
      </div>
      <div className="ind rv d2">
        <svg className="ico">
          <use href="#i-mega" />
        </svg>
        <p>
          <span data-l="en">
            Advertising Agencies
          </span>
          <span data-l="ar">
            وكالات الإعلان
          </span>
        </p>
      </div>
      <div className="ind rv d3">
        <svg className="ico">
          <use href="#i-cap" />
        </svg>
        <p>
          <span data-l="en">
            Educational Institutions
          </span>
          <span data-l="ar">
            المؤسسات التعليمية
          </span>
        </p>
      </div>
      <div className="ind rv d4">
        <svg className="ico">
          <use href="#i-music" />
        </svg>
        <p>
          <span data-l="en">
            Music 
            &amp;
             Entertainment Industry
          </span>
          <span data-l="ar">
            قطاع الموسيقى والترفيه
          </span>
        </p>
      </div>
    </div>
    <figure className="band rv" aria-hidden="true">
      <img src="/assets/img/home/studio-band.webp" alt="" loading="lazy" decoding="async" />
      <span className="cut cut--l">
      </span>
      <span className="cut cut--r">
      </span>
    </figure>
  </div>
</section>
<section className="sec relative !py-[var(--sec)] overflow-hidden has-corner" id="why">
  <figure className="corner-img" aria-hidden="true">
    <img src="/assets/img/home/why.webp" alt="" loading="lazy" decoding="async" />
    <span className="cut">
    </span>
  </figure>
  <div className="wrap w-[var(--wrap)] !mx-auto">
    <div className="tag lab rv flex items-center gap-[14px] text-[var(--red-tx)] !mb-7">
      <span data-l="en">
        04 — Why Us
      </span>
      <span data-l="ar">
        ٠٤ — لماذا نحن
      </span>
    </div>
    <div className="hblock rv d1 relative !ps-[clamp(18px,2vw,28px)]">
      <h2 className="disp h2">
        <span data-l="en">
          <span className="thin">
            Why
          </span>
          <span className="red">
            Spirit Media Production
          </span>
        </span>
        <span data-l="ar">
          <span className="thin">
            لماذا
          </span>
          <span className="red">
            سبريت للإنتاج الفني؟
          </span>
        </span>
      </h2>
    </div>
    <div className="why-grid">
      <div className="why rv">
        <span className="n">
          01
        </span>
        <svg className="ico">
          <use href="#i-calendar" />
        </svg>
        <div className="rule">
        </div>
        <p data-l="en">
          More than a decade of production excellence.
        </p>
        <p data-l="ar">
          أكثر من عقد من الخبرة والتميز في مجال الإنتاج.
        </p>
      </div>
      <div className="why rv d1">
        <span className="n">
          02
        </span>
        <svg className="ico">
          <use href="#i-clap" />
        </svg>
        <div className="rule">
        </div>
        <p data-l="en">
          International-standard cinematic workflows.
        </p>
        <p data-l="ar">
          اعتماد أساليب عمل سينمائية وفق أعلى المعايير الدولية.
        </p>
      </div>
      <div className="why rv d2">
        <span className="n">
          03
        </span>
        <svg className="ico">
          <use href="#i-docu" />
        </svg>
        <div className="rule">
        </div>
        <p data-l="en">
          Specialized expertise in documentary filmmaking and cultural storytelling.
        </p>
        <p data-l="ar">
          خبرة متخصصة في صناعة الأفلام الوثائقية وسرد القصص الثقافية.
        </p>
      </div>
      <div className="why rv d3">
        <span className="n">
          04
        </span>
        <svg className="ico">
          <use href="#i-target" />
        </svg>
        <div className="rule">
        </div>
        <p data-l="en">
          End-to-end production capabilities from concept to global delivery.
        </p>
        <p data-l="ar">
          قدرات إنتاجية متكاملة تمتد من تطوير الفكرة وحتى التسليم العالمي.
        </p>
      </div>
      <div className="why rv">
        <span className="n">
          05
        </span>
        <svg className="ico">
          <use href="#i-people" />
        </svg>
        <div className="rule">
        </div>
        <p data-l="en">
          Experienced creative and technical professionals.
        </p>
        <p data-l="ar">
          فريق من الكفاءات الإبداعية والتقنية ذات الخبرة.
        </p>
      </div>
      <div className="why rv d1">
        <span className="n">
          06
        </span>
        <svg className="ico">
          <use href="#i-post" />
        </svg>
        <div className="rule">
        </div>
        <p data-l="en">
          Premium post-production and cinematic finishing.
        </p>
        <p data-l="ar">
          خدمات متقدمة في مرحلة ما بعد الإنتاج وإنهاء الأعمال بجودة سينمائية.
        </p>
      </div>
      <div className="why rv d2">
        <span className="n">
          07
        </span>
        <svg className="ico">
          <use href="#i-hand" />
        </svg>
        <div className="rule">
        </div>
        <p data-l="en">
          Reliable execution for international broadcasters and institutional partners.
        </p>
        <p data-l="ar">
          تنفيذ احترافي وموثوق للمشروعات لصالح شركات البث الدولية والشركاء من المؤسسات.
        </p>
      </div>
      <div className="why rv d3">
        <span className="n">
          08
        </span>
        <svg className="ico">
          <use href="#i-badge" />
        </svg>
        <div className="rule">
        </div>
        <p data-l="en">
          A proven commitment to quality, authenticity, and visual excellence.
        </p>
        <p data-l="ar">
          التزام راسخ بالجودة والأصالة والتميز البصري.
        </p>
      </div>
    </div>
  </div>
</section>
<section className="sec relative !py-[var(--sec)] overflow-hidden" id="expertise">
  <div className="wrap w-[var(--wrap)] !mx-auto">
    <div className="tag lab rv flex items-center gap-[14px] text-[var(--red-tx)] !mb-7">
      <span data-l="en">
        05 — Expertise
      </span>
      <span data-l="ar">
        ٠٥ — خبراتنا
      </span>
    </div>
    <div className="hblock rv d1 relative !ps-[clamp(18px,2vw,28px)]">
      <h2 className="disp h2">
        <span data-l="en">
          <span className="thin">
            Our
          </span>
          <span className="red">
            Expertise
          </span>
        </span>
        <span data-l="ar">
          <span className="thin">
            خبراتنا
          </span>
          <span className="red">
            الأساسية
          </span>
        </span>
      </h2>
      <p className="lead intro !mt-[22px]" data-l="en">
        We provide fully integrated production services across every stage of the creative process.
      </p>
      <p className="lead intro !mt-[22px]" data-l="ar">
        نقدم خدمات إنتاج متكاملة تغطي جميع مراحل العملية الإبداعية، بدءًا من تطوير الفكرة وحتى إنتاج وتسليم المحتوى بجودة احترافية.
      </p>
    </div>
    <div className="exp-track" id="track">
      <div className="stage rv">
        <div className="num">
          01
        </div>
        <svg className="ico">
          <use href="#i-bulb" />
        </svg>
        <h4>
          <span data-l="en">
            Original Content Development
          </span>
          <span data-l="ar">
            تطوير المحتوى الأصلي
          </span>
        </h4>
        <div className="rule">
        </div>
        <ul data-l="en">
          <li>
            Research 
            &amp;
             Development
          </li>
          <li>
            Creative Concepts
          </li>
          <li>
            Documentary Development
          </li>
          <li>
            Scriptwriting
          </li>
          <li>
            Editorial Strategy
          </li>
          <li>
            Historical 
            &amp;
             Cultural Research
          </li>
        </ul>
        <ul data-l="ar">
          <li>
            البحث والتطوير
          </li>
          <li>
            تطوير الأفكار الإبداعية
          </li>
          <li>
            تطوير الأفلام الوثائقية
          </li>
          <li>
            كتابة السيناريو
          </li>
          <li>
            الاستراتيجية التحريرية
          </li>
          <li>
            البحث التاريخي والثقافي
          </li>
        </ul>
      </div>
      <div className="stage rv d1">
        <div className="num">
          02
        </div>
        <svg className="ico">
          <use href="#i-clap" />
        </svg>
        <h4>
          <span data-l="en">
            Production
          </span>
          <span data-l="ar">
            الإنتاج
          </span>
        </h4>
        <div className="rule">
        </div>
        <ul data-l="en">
          <li>
            Documentary Films
          </li>
          <li>
            Television Programs
          </li>
          <li>
            Commercials
          </li>
          <li>
            Corporate Films
          </li>
          <li>
            Brand Storytelling
          </li>
          <li>
            Concert 
            &amp;
             Live Event Production
          </li>
          <li>
            Short Films
          </li>
          <li>
            Digital Originals
          </li>
          <li>
            Animation 
            &amp;
             Motion Graphics
          </li>
        </ul>
        <ul data-l="ar">
          <li>
            إنتاج الأفلام الوثائقية
          </li>
          <li>
            إنتاج البرامج التلفزيونية
          </li>
          <li>
            إنتاج الإعلانات التجارية
          </li>
          <li>
            إنتاج الأفلام السينمائية
          </li>
          <li>
            سرد قصص العلامات التجارية
          </li>
          <li>
            إنتاج الحفلات والفعاليات المباشرة
          </li>
          <li>
            إنتاج الأفلام القصيرة
          </li>
          <li>
            إنتاج المحتوى الرقمي الأصلي
          </li>
          <li>
            الرسوم المتحركة والموشن جرافيك
          </li>
        </ul>
      </div>
      <div className="stage rv d2">
        <div className="num">
          03
        </div>
        <svg className="ico">
          <use href="#i-gear" />
        </svg>
        <h4>
          <span data-l="en">
            Production Services
          </span>
          <span data-l="ar">
            خدمات الإنتاج
          </span>
        </h4>
        <div className="rule">
        </div>
        <ul data-l="en">
          <li>
            Executive Production
          </li>
          <li>
            Line Production
          </li>
          <li>
            Production Management
          </li>
          <li>
            Location Management
          </li>
          <li>
            Casting Coordination
          </li>
          <li>
            Equipment 
            &amp;
             Crew Management
          </li>
        </ul>
        <ul data-l="ar">
          <li>
            الإنتاج التنفيذي
          </li>
          <li>
            إدارة مواقع التصوير (التصاريح الأمنية والموافقات)
          </li>
          <li>
            تنسيق اختيار المواهب
          </li>
          <li>
            إدارة المعدات وفرق العمل
          </li>
        </ul>
      </div>
      <div className="stage rv d3">
        <div className="num">
          04
        </div>
        <svg className="ico">
          <use href="#i-camera" />
        </svg>
        <h4>
          <span data-l="en">
            Cinematography
          </span>
          <span data-l="ar">
            التصوير السينمائي
          </span>
        </h4>
        <div className="rule">
        </div>
        <ul data-l="en">
          <li>
            Multi-Camera Production
          </li>
          <li>
            Cinema Camera Systems
          </li>
          <li>
            Drone Cinematography
          </li>
          <li>
            Studio 
            &amp;
             Location Production
          </li>
          <li>
            Lighting Design
          </li>
          <li>
            Visual Direction
          </li>
        </ul>
        <ul data-l="ar">
          <li>
            الإنتاج متعدد الكاميرات
          </li>
          <li>
            أنظمة كاميرات السينما الاحترافية
          </li>
          <li>
            التصوير السينمائي بالطائرات بدون طيار
          </li>
          <li>
            التصوير داخل الاستوديو وفي مواقع التصوير
          </li>
          <li>
            تصميم الإضاءة
          </li>
          <li>
            الإخراج البصري
          </li>
        </ul>
      </div>
      <div className="stage rv d4">
        <div className="num">
          05
        </div>
        <svg className="ico">
          <use href="#i-cut" />
        </svg>
        <h4>
          <span data-l="en">
            Post Production
          </span>
          <span data-l="ar">
            ما بعد الإنتاج
          </span>
        </h4>
        <div className="rule">
        </div>
        <ul data-l="en">
          <li>
            Editing
          </li>
          <li>
            Cinematic Color Grading
          </li>
          <li>
            Sound Design
          </li>
          <li>
            Audio Mixing
          </li>
          <li>
            Motion Graphics
          </li>
          <li>
            Visual Effects
          </li>
          <li>
            Mastering 
            &amp;
             Delivery
          </li>
        </ul>
        <ul data-l="ar">
          <li>
            المونتاج
          </li>
          <li>
            التلوين
          </li>
          <li>
            التصميم الصوتي
          </li>
          <li>
            المكساج الصوتي
          </li>
          <li>
            الموشن جرافيك
          </li>
          <li>
            المؤثرات البصرية
          </li>
          <li>
            الماسترينج والتسليم النهائي
          </li>
        </ul>
      </div>
      <div className="stage rv d4">
        <div className="num">
          06
        </div>
        <svg className="ico">
          <use href="#i-globe" />
        </svg>
        <h4>
          <span data-l="en">
            Distribution
          </span>
          <span data-l="ar">
            التوزيع
          </span>
        </h4>
        <div className="rule">
        </div>
        <ul data-l="en">
          <li>
            Broadcast Delivery
          </li>
          <li>
            Digital Distribution
          </li>
          <li>
            Festival Submission
          </li>
          <li>
            Archive Management
          </li>
          <li>
            International Content Delivery
          </li>
        </ul>
        <ul data-l="ar">
          <li>
            تسليم المحتوى للقنوات والمنصات
          </li>
          <li>
            التوزيع الرقمي
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section className="cta" id="contact">
  <img className="cta-photo" src="/assets/img/home/crew-red.webp" alt="" loading="lazy" decoding="async" />
  <div className="cta-shade" aria-hidden="true">
  </div>
  <div className="smoke smoke--photo" aria-hidden="true">
  </div>
  <div className="lens" aria-hidden="true">
    <i>
    </i>
    <i>
    </i>
    <i>
    </i>
    <i>
    </i>
    <i>
    </i>
    <i>
    </i>
  </div>
  <div className="grain" aria-hidden="true">
  </div>
  <div className="wrap w-[var(--wrap)] !mx-auto">
    <div className="cta-in">
      <p className="lab kicker rv">
        <span data-l="en">
          Your Story Deserves to Be Told
        </span>
        <span data-l="ar">
          قصتك تستحق أن تُروى
        </span>
      </p>
      <h2 className="rv d1">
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
      <div className="rule rv d2">
      </div>
      <p className="body rv d2" data-l="en">
        We tell stories through a lens that makes a difference, turning ideas into inspiring cinematic and documentary work that leaves a lasting impression on its audience.
      </p>
      <p className="body rv d2" data-l="ar">
        نحن نروي القصص من خلال عدسة تصنع الفارق؛ لنحوّل الأفكار إلى أعمال سينمائية ووثائقية ملهمة تترك أثرًا خالدًا في وجدان الجمهور.
      </p>
      <a className="btn rv d3" href={`/${lang}/contact`}>
        <span data-l="en">
          Contact Us
        </span>
        <span data-l="ar">
          تواصل معنا
        </span>
        <svg viewBox="0 0 24 24">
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

export function HomeSprite() {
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
