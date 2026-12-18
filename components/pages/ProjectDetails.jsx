import Image from 'next/image';
import { SPIRIT_DIVISIONS } from '@/content/work-data';

const localized = (content, lang) => {
  if (!content) return '';
  const text = typeof content === 'string'
    ? content
    : content[lang] || content.en || content.ar || '';
  return text.replace(/[—–]/g, '-');
};

const mediaPath = (path) => {
  if (!path) return '';
  return path.startsWith('/') || /^https?:\/\//i.test(path) ? path : `/${path}`;
};

const posterPath = (poster, lang) => {
  if (poster && typeof poster === 'object') {
    return mediaPath(poster[lang] || poster.en || poster.ar || '');
  }
  return mediaPath(poster);
};

const embedPath = (path) => {
  const source = mediaPath(path);
  const file = source.match(/^https?:\/\/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (file) return `https://drive.google.com/file/d/${encodeURIComponent(file[1])}/preview`;

  const yt = source.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/)|youtu\.be\/)([\w-]{6,})/i);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;

  const vimeo = source.match(/vimeo\.com\/(\d+)/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  const folder = source.match(/^https?:\/\/drive\.google\.com\/drive\/folders\/([^/?#]+)/i);
  if (!folder) return source;
  const resourceKey = new URL(source).searchParams.get('resourcekey');
  const key = resourceKey ? `&resourcekey=${encodeURIComponent(resourceKey)}` : '';
  return `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folder[1])}${key}#list`;
};

function LocalizedText({ en, ar }) {
  return <><span data-l="en">{en}</span><span data-l="ar">{ar}</span></>;
}

function ProjectCover({ project, title, lang }) {
  const poster = posterPath(project.poster, lang);
  const image = mediaPath(project.hero || project.image || poster);
  if (!image) {
    return (
      <div
        className="absolute inset-0 -z-[2] grid h-full w-full place-content-center justify-items-center gap-[1.2em] text-t-28"
        aria-hidden="true"
      >
        <span className="absolute start-1/2 top-1/2 aspect-square w-[clamp(120px,15vw,210px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,241,234,.07)] pointer-events-none rtl:translate-x-1/2" />
        <span className="relative font-display text-[clamp(3.2rem,8vw,7rem)] font-semibold leading-none tracking-[-.03em] text-[rgba(244,241,234,.20)]">{project.year || 'SP'}</span>
      </div>
    );
  }

  const isPoster = !!poster && image === poster;
  return (
    <Image
      quality={90}
      fill
      priority
      sizes="100vw"
      className={`-z-[2] object-cover animate-hero-enter ${
        isPoster ? 'object-[center_68%]' : 'object-[center_42%]'
      }`}
      src={image}
      alt={title}
    />
  );
}

function ProjectHero({ project, lang }) {
  const title = localized(project.title, lang);
  const category = localized(project.category, lang);
  const watchHref = project.embed || embedPath(project.watch) ? '#film' : '';
  return (
    <section
      className="relative isolate flex min-h-[clamp(520px,78svh,900px)] overflow-hidden bg-ink-2 max-[700px]:min-h-[clamp(560px,82svh,780px)]"
      id="top"
    >
      <ProjectCover project={project} title={title} lang={lang} />
      <div
        className="pointer-events-none absolute inset-0 -z-[1] [background:linear-gradient(180deg,rgba(11,11,12,.6),rgba(11,11,12,0)_30%),linear-gradient(90deg,rgba(11,11,12,.76),rgba(11,11,12,.18)_68%),linear-gradient(0deg,rgba(11,11,12,.96),rgba(11,11,12,.04)_76%)] max-[700px]:[background:linear-gradient(180deg,rgba(11,11,12,.6),rgba(11,11,12,0)_24%),linear-gradient(0deg,rgba(11,11,12,.97),rgba(11,11,12,.10)_90%)]"
        aria-hidden="true"
      />
      <div
        className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] flex min-h-[inherit] flex-col pt-[calc(var(--nav)+clamp(24px,4vw,48px))] pb-[clamp(36px,6vw,80px)] max-[700px]:pt-[calc(var(--nav)+22px)] max-[700px]:pb-[34px]`}
      >
        <nav
          className={`flex gap-[.7em] text-[.72rem] uppercase tracking-[.14em] text-t-28 mb-[clamp(22px,3vw,36px)] rtl:text-[.86rem] rtl:tracking-normal rtl:normal-case [&_a:hover]:text-red-tx !m-0 !text-[rgba(244,241,234,.72)] [&_a]:!text-paper`}
          aria-label={lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}
        >
          <a href={`/${lang}/work`}><LocalizedText en="All Work" ar="كل الأعمال" /></a>
          <span aria-hidden="true">/</span><span aria-current="page">{title}</span>
        </nav>
        <div className="mt-auto max-w-[1280px]">
          <div className="mb-[clamp(16px,2.4vw,30px)] flex flex-wrap gap-[clamp(14px,2vw,26px)] max-[700px]:mb-[14px]">
            {category && <span className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em] text-t-46 [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case !text-paper text-red-tx`}>{category}</span>}
            {project.year && <span className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em] text-t-46 [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case !text-paper`}>{project.year}</span>}
          </div>
          <h1 className="max-w-[30ch] font-display text-[clamp(2.35rem,4.6vw,4.8rem)] font-extrabold uppercase leading-[1.04] tracking-[.005em] [font-stretch:118%] [overflow-wrap:anywhere] [text-wrap:balance] rtl:max-w-[20ch] rtl:text-[clamp(2.3rem,5vw,5.2rem)] rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:leading-[1.3] rtl:tracking-normal rtl:[font-stretch:normal] max-[700px]:text-[clamp(2rem,8vw,2.8rem)] rtl:max-[700px]:text-[clamp(1.9rem,7.5vw,2.6rem)]">
            {title}
          </h1>
          <ProjectActions project={project} watchHref={watchHref} />
        </div>
      </div>
    </section>
  );
}

function ProjectActions({ project, watchHref }) {
  const promo = embedPath(project.promo);
  if (!watchHref && !promo) return null;

  return (
    <div className={`flex flex-wrap items-center gap-[clamp(22px,3vw,46px)] mt-[clamp(22px,3vw,38px)]`}>
      {watchHref && (
        <a
          className={`group relative isolate inline-flex items-center gap-[.85em] overflow-hidden border-[1.5px] border-red px-[1.7em] py-[1em] font-display text-[.76rem] font-semibold uppercase tracking-[.2em] text-paper [font-stretch:112%] transition-colors duration-400 rtl:font-ar rtl:tracking-normal after:absolute after:inset-0 after:-z-10 after:origin-left after:scale-x-0 after:bg-red after:content-[''] after:transition-transform after:duration-500 after:ease-e hover:after:scale-x-100 rtl:after:origin-right border-red bg-red text-paper hover:bg-red-deep whitespace-nowrap`}
          href={watchHref}
          {...(watchHref === '#film' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        >
          <LocalizedText en="Watch" ar="مشاهدة" />
        </a>
      )}
      {promo && <a className={`group relative isolate inline-flex items-center gap-[.85em] overflow-hidden border-[1.5px] border-red px-[1.7em] py-[1em] font-display text-[.76rem] font-semibold uppercase tracking-[.2em] text-paper [font-stretch:112%] transition-colors duration-400 rtl:font-ar rtl:tracking-normal after:absolute after:inset-0 after:-z-10 after:origin-left after:scale-x-0 after:bg-red after:content-[''] after:transition-transform after:duration-500 after:ease-e hover:after:scale-x-100 rtl:after:origin-right whitespace-nowrap`} href="#promo"><LocalizedText en="View Promo" ar="مشاهدة البرومو" /></a>}
    </div>
  );
}

function ProjectOverview({ project, lang }) {
  const synopsis = localized(project.synopsis, lang) || localized(project.desc, lang);
  const role = localized(project.role, lang);
  const division = localized(SPIRIT_DIVISIONS.find((item) => item.id === project.division)?.title, lang);
  return (
    <section
      className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] grid grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)] items-start gap-[var(--gap)] py-[clamp(64px,9vw,132px)] max-[900px]:grid-cols-1 max-[700px]:py-16`}
    >
      <div>
        <h2 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d3 rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] mb-[clamp(18px,2.4vw,30px)]`}><LocalizedText en="The Story" ar="عن المشروع" /></h2>
        {synopsis && (
          <p className="max-w-[68ch] text-[clamp(1.08rem,1.35vw,1.3rem)] leading-[1.68] text-paper rtl:text-[clamp(1.08rem,1.32vw,1.26rem)] rtl:leading-[1.9]">
            {synopsis}
          </p>
        )}
        {project.note && <p className={`text-[clamp(1rem,1.05vw,1.09rem)] leading-[1.78] text-t-70 max-w-[64ch] rtl:text-[clamp(.98rem,1.05vw,1.08rem)] rtl:leading-[2] rtl:max-w-[56ch] mt-[1.2em]`}>{localized(project.note, lang)}</p>}
      </div>
      <dl className="grid">
        {project.year && <Credit label={<LocalizedText en="Year" ar="السنة" />} value={project.year} />}
        {division && <Credit label={<LocalizedText en="Division" ar="القسم" />} value={division} />}
        {role && <Credit label={<LocalizedText en="Role" ar="الدور" />} value={role} />}
        <Credit label={<LocalizedText en="Production" ar="الإنتاج" />} value="Spirit Media Production" />
      </dl>
    </section>
  );
}

function Credit({ label, value }) {
  return (
    <div className="grid grid-cols-[minmax(76px,.3fr)_minmax(0,1fr)] items-baseline gap-[18px] border-t border-hair-soft py-[clamp(22px,3vw,34px)] last:border-b">
      <dt className="font-ui text-[.7rem] tracking-[.18em] text-red-tx">{label}</dt>
      <dd className="text-t-70">{value}</dd>
    </div>
  );
}

function ProjectPlayer({ embed, title, image, ratio, id, frameClassName = '', label, year }) {
  const cover = mediaPath(image);
  return (
    <div
      id={id}
      className={`reel-frame group/reel relative isolate w-full aspect-video cursor-pointer overflow-hidden [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0 [background:radial-gradient(60%_90%_at_50%_50%,rgba(227,162,74,.11),transparent_68%),radial-gradient(120%_80%_at_10%_110%,rgba(155,10,17,.13),transparent_60%),var(--color-ink-2)] before:absolute before:inset-[clamp(12px,1.6vw,26px)] before:z-[1] before:pointer-events-none before:border before:border-[rgba(244,241,234,.08)] before:content-[''] after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:bg-[linear-gradient(180deg,rgba(11,11,12,.55),rgba(11,11,12,.16)_42%,rgba(11,11,12,.72))] after:content-[''] after:transition-[background,opacity] after:duration-[.8s] after:ease-e2 [.playing&]:after:opacity-0${frameClassName ? ` ${frameClassName}` : ''}`}
      style={{ aspectRatio: ratio }}
      role="button"
      tabIndex="0"
      data-embed={embed}
      data-embed-title={title}
      aria-label={label}
    >
      {cover ? <Image quality={90} fill sizes="(max-width: 900px) 92vw, 75vw" className="h-full w-full object-cover transition-[transform,filter] duration-[1.6s,1s] motion-safe:group-hover/reel:scale-[1.035]" src={cover} alt="" /> : <ProjectPlate year={year} />}
      <span className={`absolute start-1/2 top-1/2 z-[3] grid aspect-square w-[clamp(72px,8.5vw,116px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[rgba(244,241,234,.42)] text-paper after:absolute after:-inset-px after:rounded-full after:border after:border-[rgba(244,241,234,.28)] after:content-[""] after:animate-ring transition-[border-color,background] duration-[.6s] ease-e2 rtl:translate-x-1/2 group-hover/reel:border-paper group-hover/reel:bg-[rgba(244,241,234,.08)] [.playing_&]:hidden`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="w-[22%] h-[22%] fill-current ms-[14%] rtl:scale-x-[-1] rtl:ms-0 rtl:me-[14%]"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </div>
  );
}

function ProjectFilm({ project, lang }) {
  const embed = project.embed || embedPath(project.watch);
  if (!embed) return null;
  const title = localized(project.title, lang);
  const ratio = project.ratio || (project.portrait ? '9/16' : '16/9');
  return (
    <section
      className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] pb-[clamp(64px,9vw,132px)] [&_.reel-frame]:cursor-pointer`}
      id="film"
      aria-label={title}
    >
      <h2 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d3 rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] mb-[clamp(20px,3vw,38px)]`}><LocalizedText en="Watch Video" ar="مشاهدة الفيديو" /></h2>
      <ProjectPlayer embed={embed} title={title} image={project.hero || project.image} ratio={ratio} frameClassName={project.portrait ? 'max-w-[min(420px,88vw)] mx-auto' : ''} label={lang === 'ar' ? `تشغيل ${title}` : `Play ${title}`} year={project.year} />
    </section>
  );
}

function ProjectPromo({ project, lang }) {
  const embed = embedPath(project.promo);
  if (!embed) return null;
  const title = localized(project.title, lang);
  const ratio = project.ratio || (project.portrait ? '9/16' : '16/9');
  return (
    <section
      className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] my-[clamp(64px,9vw,132px)]`}
      id="promo"
      aria-label={lang === 'ar' ? `البرومو: ${title}` : `${title} promo`}
    >
      <h2 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d3 rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] mb-[clamp(20px,3vw,38px)]`}><LocalizedText en="Promo" ar="البرومو" /></h2>
      <ProjectPlayer
        embed={embed}
        title={lang === 'ar' ? `البرومو: ${title}` : `${title} promo`}
        image={project.hero || project.image}
        ratio={ratio}
        frameClassName={project.portrait ? 'max-w-[min(420px,88vw)] mx-auto' : ''}
        label={lang === 'ar' ? `تشغيل برومو ${title}` : `Play ${title} promo`}
        year={project.year}
      />
    </section>
  );
}

function ProjectPlate({ year }) {
  return (
    <span className="absolute inset-0 grid place-content-center justify-items-center gap-[1.4em] overflow-hidden bg-ink-2" aria-hidden="true">
      <span className="absolute start-1/2 top-1/2 aspect-square w-[clamp(120px,15vw,210px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,241,234,.07)] pointer-events-none rtl:translate-x-1/2" />
      <span className="relative font-display text-[clamp(3.2rem,8vw,7rem)] font-semibold leading-none tracking-[-.03em] text-[rgba(244,241,234,.20)]">{year || 'SP'}</span>
    </span>
  );
}

function ProjectSoundtrack({ soundtrack, project, lang }) {
  const cover = mediaPath(soundtrack.cover);
  const composer = localized(soundtrack.composer, lang);
  const title = localized(project.title, lang);
  const tracks = soundtrack.tracks || [];
  return (
    <div id="score">
      <h2 className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em] text-t-46 [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case mb-[1.1em] text-gold`}><LocalizedText en="Soundtrack" ar="الموسيقى التصويرية" /></h2>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-[clamp(16px,2.4vw,28px)] max-[520px]:grid-cols-1" data-ost>
        {cover && (
          <figure className="m-0 w-[clamp(118px,15vw,172px)] bg-ink-3">
            <Image quality={90} width={512} height={724} sizes="172px" className="block h-auto w-full" src={cover} alt={title} />
          </figure>
        )}
        <div>
          {composer && (
            <p className="mb-[.9em] mt-0 font-ui text-[.88rem] text-t-70 rtl:font-ar">
              <span className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em] text-t-46 [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case !inline text-red-tx`}><LocalizedText en="Music by" ar="موسيقى" /></span> {composer}
            </p>
          )}
          {tracks.length > 0 && <TrackList tracks={tracks} lang={lang} title={title} />}
        </div>
      </div>
    </div>
  );
}

function TrackButton({ track, index, lang }) {
  const trackTitle = localized(track.t, lang);
  const source = track.src
    ? mediaPath(track.src)
    : track.driveId
      ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(track.driveId)}`
      : '';
  return (
    <li className="border-b border-[rgba(196,16,29,.26)] font-ui text-[.9rem] text-t-70 rtl:font-ar">
      <button
        type="button"
        className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-[.9em] bg-transparent py-[.6em] text-start text-t-70 transition-colors duration-[250ms] ease-e2 hover:text-paper aria-[current=true]:text-paper focus-visible:outline-1 focus-visible:outline-offset-[3px] focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-[.46]"
        data-src={source || undefined}
        data-track-name={trackTitle}
        aria-label={`${lang === 'ar' ? 'تشغيل' : 'Play'} ${trackTitle}`}
        disabled={!source}
      >
        <span className="text-[.76rem] tracking-[.1em] text-[rgba(227,162,74,.78)] [font-variant-numeric:tabular-nums]">{String(index + 1).padStart(2, '0')}</span>
        <span>{trackTitle}</span>
        {track.len && <span className="text-[.8rem] text-[rgba(227,162,74,.78)] [font-variant-numeric:tabular-nums]">{track.len}</span>}
        <svg className="h-[14px] w-[14px] fill-current text-red-tx" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
      </button>
    </li>
  );
}

function TrackList({ tracks, lang, title }) {
  return (
    <>
      <ol className="m-0 mb-[1.2em] list-none p-0">
        {tracks.map((track, index) => <TrackButton key={`${localized(track.t, lang)}-${index}`} track={track} index={index} lang={lang} />)}
      </ol>
      <audio
        className="mt-[18px] w-full [&[hidden]]:hidden"
        data-ost-player=""
        controls
        preload="metadata"
        hidden
      />
      <p
        className="mt-[.45em] min-h-[1.5em] text-[.8rem] text-t-46 aria-[invalid=true]:text-red-tx"
        data-ost-status=""
        role="status"
        aria-live="polite"
        data-error-en="This track could not be played. Please try again later."
        data-error-ar="تعذر تشغيل هذه المقطوعة. حاول مرة أخرى لاحقًا."
      >
        <LocalizedText en="Choose a track to play it here." ar="اختر مقطوعة لتشغيلها هنا." />
      </p>
    </>
  );
}

function ProjectPoster({ project, lang }) {
  const poster = posterPath(project.poster, lang);
  if (!poster) return null;
  const title = localized(project.title, lang);
  return (
    <div>
      <h2 className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em] text-t-46 [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case mb-[1.1em] text-gold`}><LocalizedText en="Poster" ar="البوستر" /></h2>
      <a className="group relative block max-w-[300px]" href={poster} data-lb="project-poster" aria-label={lang === 'ar' ? `عرض بوستر ${title}` : `View poster for ${title}`}>
        <Image quality={90} width={600} height={850} sizes="300px" className="block h-auto w-full bg-ink-3 transition-opacity duration-500 ease-e2 group-hover:opacity-[.82]" src={poster} alt={title} />
        <span className={`group relative isolate inline-flex items-center gap-[.85em] overflow-hidden border-[1.5px] border-red px-[1.7em] py-[1em] font-display text-[.76rem] font-semibold uppercase tracking-[.2em] text-paper [font-stretch:112%] transition-colors duration-400 rtl:font-ar rtl:tracking-normal after:absolute after:inset-0 after:-z-10 after:origin-left after:scale-x-0 after:bg-red after:content-[''] after:transition-transform after:duration-500 after:ease-e hover:after:scale-x-100 rtl:after:origin-right border-red text-paper mt-[.9em]`}><LocalizedText en="View Poster" ar="عرض البوستر" /></span>
      </a>
    </div>
  );
}

function ProjectMaterials({ project, lang }) {
  if (!project.soundtrack && !project.poster) return null;
  return (
    <section
      className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] mb-[clamp(64px,9vw,132px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] items-start gap-[clamp(24px,4vw,56px)] border-t border-hair-soft pt-[clamp(26px,3.6vw,48px)]`}
      aria-label={lang === 'ar' ? 'مواد إضافية' : 'Additional materials'}
    >
      {project.soundtrack && <ProjectSoundtrack soundtrack={project.soundtrack} project={project} lang={lang} />}
      <ProjectPoster project={project} lang={lang} />
    </section>
  );
}

function EpisodePlayer({ id, embed, poster, title, lang, aspectClass }) {
  return (
    <div
      id={id}
      className={`reel-frame group relative cursor-pointer overflow-hidden bg-ink-3 [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0 after:pointer-events-none after:absolute after:inset-0 after:shadow-[inset_0_0_0_1px_rgba(227,162,74,.16)] after:content-[''] ${aspectClass}`}
      role="button"
      tabIndex="0"
      data-embed={embed}
      data-embed-title={title}
      aria-label={lang === 'ar' ? `تشغيل ${title}` : `Play ${title}`}
    >
      <Image quality={90} fill sizes="(max-width: 620px) 92vw, 320px" className="bg-ink-3 object-cover" src={poster} alt="" />
      <span className={`absolute start-1/2 top-1/2 z-[3] grid aspect-square w-[clamp(72px,8.5vw,116px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[rgba(244,241,234,.42)] text-paper after:absolute after:-inset-px after:rounded-full after:border after:border-[rgba(244,241,234,.28)] after:content-[""] after:animate-ring transition-[border-color,background] duration-[.6s] ease-e2 rtl:translate-x-1/2 group-hover/reel:border-paper group-hover/reel:bg-[rgba(244,241,234,.08)] [.playing_&]:hidden`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="w-[22%] h-[22%] fill-current ms-[14%] rtl:scale-x-[-1] rtl:ms-0 rtl:me-[14%]"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </div>
  );
}

function EpisodeCard({ episode, index, lang }) {
  const title = localized(episode.title, lang);
  const poster = mediaPath(episode.poster);
  const watchEmbed = embedPath(episode.watch);
  const promoEmbed = embedPath(episode.promo);
  const primary = watchEmbed || promoEmbed;
  const showPromoPlayer = !!(poster && promoEmbed && watchEmbed && promoEmbed !== watchEmbed);
  return (
    <article className="flex flex-col gap-[.9em]">
      {poster && primary ? (
        <EpisodePlayer id={`episode-${index}`} embed={primary} poster={poster} title={title} lang={lang} aspectClass="aspect-[3/4]" />
      ) : poster ? (
        <span className="relative block aspect-[3/4] overflow-hidden bg-ink-3">
          <Image quality={90} fill sizes="(max-width: 620px) 92vw, 320px" className="bg-ink-3 object-contain" src={poster} alt={title} />
        </span>
      ) : null}
      <div className="flex flex-col gap-[.5em]">
        <span className="font-ui text-[.74rem] tracking-[.16em] text-gold rtl:font-ar rtl:tracking-normal">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="m-0 font-display text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.2] text-paper rtl:font-ar rtl:leading-[1.45]">{title}</h3>
        {episode.desc && <p className="m-0 text-[.92rem] text-t-70">{localized(episode.desc, lang)}</p>}
        <EpisodeLinks episode={episode} index={index} />
      </div>
      {showPromoPlayer && (
        <EpisodePlayer
          id={`episode-${index}-promo`}
          embed={promoEmbed}
          poster={poster}
          title={lang === 'ar' ? `بروم ${title}` : `${title} promo`}
          lang={lang}
          aspectClass="aspect-video"
        />
      )}
    </article>
  );
}

function EpisodeLinks({ episode, index }) {
  const watchEmbed = embedPath(episode.watch);
  const promoEmbed = embedPath(episode.promo);
  const promoHref = watchEmbed && promoEmbed !== watchEmbed ? `#episode-${index}-promo` : `#episode-${index}`;
  return (
    <div className="m-[.2em_0_0] flex flex-wrap gap-[1.1em] [&_a]:border-b [&_a]:border-[rgba(196,16,29,.4)] [&_a]:pb-[.35em] [&_a]:font-ui [&_a]:text-[.74rem] [&_a]:uppercase [&_a]:tracking-[.14em] [&_a]:text-red-tx [&_a]:transition-colors [&_a]:duration-300 [&_a]:ease-e [&_a:hover]:border-gold [&_a:hover]:text-gold rtl:[&_a]:font-ar rtl:[&_a]:text-[.86rem] rtl:[&_a]:normal-case rtl:[&_a]:tracking-normal">
      {watchEmbed && <a href={`#episode-${index}`}><LocalizedText en="Watch Episode" ar="مشاهدة الحلقة" /></a>}
      {promoEmbed && <a href={promoHref}><LocalizedText en="View Promo" ar="مشاهدة البرومو" /></a>}
    </div>
  );
}

function ProjectEpisodes({ episodes, lang }) {
  if (!episodes.length) return null;
  return (
    <section className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] my-[clamp(64px,9vw,132px)]`} id="episodes">
      <h2 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d3 rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] mb-[clamp(20px,3vw,38px)]`}><LocalizedText en="Episodes" ar="الحلقات" /></h2>
      <div className="mt-[1.6em] grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[clamp(18px,2.4vw,34px)]">
        {episodes.map((episode, index) => <EpisodeCard key={`${localized(episode.title, lang)}-${index}`} episode={episode} index={index} lang={lang} />)}
      </div>
    </section>
  );
}

function MediaGallery({ title, images, label, lang }) {
  if (!images?.length) return null;
  return (
    <section className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] my-[clamp(64px,9vw,132px)]`}>
      <h2 className={`font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d3 rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal] mb-[clamp(20px,3vw,38px)]`}>{label}</h2>
      <div className="mt-[clamp(22px,3vw,40px)] grid grid-cols-12 gap-[clamp(8px,1.3vw,20px)] max-[700px]:grid-cols-2">
        {images.map((image, index) => <GalleryItem key={`${image}-${index}`} image={image} title={title} index={index} lang={lang} />)}
      </div>
    </section>
  );
}

function GalleryItem({ image, title, index, lang }) {
  const src = mediaPath(image);
  const label = lang === 'ar' ? `عرض الصورة ${index + 1} من ${title}` : `View still ${index + 1} from ${title}`;
  return (
    <a
      className="group relative col-span-4 block aspect-[16/10] overflow-hidden bg-ink-2 [&:first-child]:col-span-7 [&:nth-child(2)]:col-span-5 max-[700px]:col-span-1 max-[700px]:[&:first-child]:col-span-2"
      href={src}
      data-lb="project-stills"
      aria-label={label}
    >
      <Image
        quality={90}
        fill
        sizes="(max-width: 700px) 50vw, 40vw"
        className="object-cover [transition:transform_1s_var(--ease-e),opacity_.5s_var(--ease-e2)] group-hover:scale-[1.035] group-hover:opacity-[.86]"
        src={src}
        alt=""
      />
    </a>
  );
}

export default function ProjectDetails({ lang, project }) {
  const title = localized(project.title, lang);
  return (
    <main id="main">
      <ProjectHero project={project} lang={lang} />
      <ProjectOverview project={project} lang={lang} />
      <ProjectFilm project={project} lang={lang} />
      <ProjectPromo project={project} lang={lang} />
      <ProjectMaterials project={project} lang={lang} />
      <ProjectEpisodes episodes={project.episodes || []} lang={lang} />
      <MediaGallery title={title} images={project.gallery} label={localized({ en: 'Stills', ar: 'صور من الفيلم' }, lang)} lang={lang} />
      <MediaGallery title={title} images={project.bts} label={localized({ en: 'Behind the Scenes', ar: 'كواليس التصوير' }, lang)} lang={lang} />
      <div className={`mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)] pb-[clamp(72px,10vw,144px)] pt-0`}>
        <a className={`group relative isolate inline-flex items-center gap-[.85em] overflow-hidden border-[1.5px] border-red px-[1.7em] py-[1em] font-display text-[.76rem] font-semibold uppercase tracking-[.2em] text-paper [font-stretch:112%] transition-colors duration-400 rtl:font-ar rtl:tracking-normal after:absolute after:inset-0 after:-z-10 after:origin-left after:scale-x-0 after:bg-red after:content-[''] after:transition-transform after:duration-500 after:ease-e hover:after:scale-x-100 rtl:after:origin-right whitespace-nowrap`} href={`/${lang}/work`}><LocalizedText en="Back to All Work" ar="العودة إلى كل الأعمال" /></a>
      </div>
    </main>
  );
}
