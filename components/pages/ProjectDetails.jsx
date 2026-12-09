import Image from 'next/image';
import { SPIRIT_DIVISIONS } from '@/content/work-data';
import {
  wrap as workWrap,
  d3,
  lab as wlab,
  labGold,
  body as wbody,
  cta,
  ctaSolid,
  ctaGold,
  ctas,
  reelFrame,
  reelImg,
  play,
  playIcon,
  crumb as crumbCls,
  values as valuesCls,
  valueN,
  plate as plateCls,
  plateN,
  plateRing,
} from '@/components/workUi';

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
        <span className={plateRing} />
        <span className={plateN}>{project.year || 'SP'}</span>
      </div>
    );
  }

  const isPoster = !!poster && image === poster;
  return (
    <Image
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
        className={`${workWrap} flex min-h-[inherit] flex-col pt-[calc(var(--nav)+clamp(24px,4vw,48px))] pb-[clamp(36px,6vw,80px)] max-[700px]:pt-[calc(var(--nav)+22px)] max-[700px]:pb-[34px]`}
      >
        <nav
          className={`${crumbCls} !m-0 !text-[rgba(244,241,234,.72)] [&_a]:!text-paper`}
          aria-label={lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}
        >
          <a href={`/${lang}/work`}><LocalizedText en="All Work" ar="كل الأعمال" /></a>
          <span aria-hidden="true">/</span><span aria-current="page">{title}</span>
        </nav>
        <div className="mt-auto max-w-[1280px]">
          <div className="mb-[clamp(16px,2.4vw,30px)] flex flex-wrap gap-[clamp(14px,2vw,26px)] max-[700px]:mb-[14px]">
            {category && <span className={`${wlab} !text-paper ${labGold}`}>{category}</span>}
            {project.year && <span className={`${wlab} !text-paper`}>{project.year}</span>}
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
    <div className={`${ctas} mt-[clamp(22px,3vw,38px)]`}>
      {watchHref && (
        <a
          className={`${ctaSolid} whitespace-nowrap`}
          href={watchHref}
          {...(watchHref === '#film' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        >
          <LocalizedText en="Watch" ar="مشاهدة" />
        </a>
      )}
      {promo && <a className={`${cta} whitespace-nowrap`} href="#promo"><LocalizedText en="View Promo" ar="مشاهدة البرومو" /></a>}
    </div>
  );
}

function ProjectOverview({ project, lang }) {
  const synopsis = localized(project.synopsis, lang) || localized(project.desc, lang);
  const role = localized(project.role, lang);
  const division = localized(SPIRIT_DIVISIONS.find((item) => item.id === project.division)?.title, lang);
  return (
    <section
      className={`${workWrap} grid grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)] items-start gap-[var(--gap)] py-[clamp(64px,9vw,132px)] max-[900px]:grid-cols-1 max-[700px]:py-16`}
    >
      <div>
        <h2 className={`${d3} mb-[clamp(18px,2.4vw,30px)]`}><LocalizedText en="The Story" ar="عن المشروع" /></h2>
        {synopsis && (
          <p className="max-w-[68ch] text-[clamp(1.08rem,1.35vw,1.3rem)] leading-[1.68] text-paper rtl:text-[clamp(1.08rem,1.32vw,1.26rem)] rtl:leading-[1.9]">
            {synopsis}
          </p>
        )}
        {project.note && <p className={`${wbody} mt-[1.2em]`}>{localized(project.note, lang)}</p>}
      </div>
      <dl className={valuesCls}>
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
      <dt className={valueN}>{label}</dt>
      <dd className="text-t-70">{value}</dd>
    </div>
  );
}

function ProjectPlayer({ embed, title, image, ratio, id, frameClassName = '', label, year }) {
  const cover = mediaPath(image);
  return (
    <div
      id={id}
      className={`${reelFrame}${frameClassName ? ` ${frameClassName}` : ''}`}
      style={{ aspectRatio: ratio }}
      role="button"
      tabIndex="0"
      data-embed={embed}
      data-embed-title={title}
      aria-label={label}
    >
      {cover ? <Image fill sizes="(max-width: 900px) 92vw, 75vw" className={reelImg} src={cover} alt="" /> : <ProjectPlate year={year} />}
      <span className={`${play} [.playing_&]:hidden`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className={playIcon}><path d="M8 5v14l11-7z" /></svg>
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
      className={`${workWrap} pb-[clamp(64px,9vw,132px)] [&_.reel-frame]:cursor-pointer`}
      id="film"
      aria-label={title}
    >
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
      className={`${workWrap} my-[clamp(64px,9vw,132px)]`}
      id="promo"
      aria-label={lang === 'ar' ? `البرومو: ${title}` : `${title} promo`}
    >
      <h2 className={`${d3} mb-[clamp(20px,3vw,38px)]`}><LocalizedText en="Promo" ar="البرومو" /></h2>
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
    <span className={plateCls} aria-hidden="true">
      <span className={plateRing} />
      <span className={plateN}>{year || 'SP'}</span>
    </span>
  );
}

function ProjectSoundtrack({ soundtrack, project, lang }) {
  const cover = mediaPath(soundtrack.cover);
  const composer = localized(soundtrack.composer, lang);
  const title = localized(project.title, lang);
  const tracks = soundtrack.tracks || [];
  return (
    <div>
      <h2 className={`${wlab} mb-[1.1em] text-gold`}><LocalizedText en="Soundtrack" ar="الموسيقى التصويرية" /></h2>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-[clamp(16px,2.4vw,28px)] max-[520px]:grid-cols-1" data-ost>
        {cover && (
          <figure className="m-0 w-[clamp(118px,15vw,172px)] bg-ink-3">
            <Image width={512} height={724} sizes="172px" className="block h-auto w-full" src={cover} alt="" />
          </figure>
        )}
        <div>
          {composer && (
            <p className="mb-[.9em] mt-0 font-ui text-[.88rem] text-t-70 rtl:font-ar">
              <span className={`${wlab} !inline ${labGold}`}><LocalizedText en="Music by" ar="موسيقى" /></span> {composer}
            </p>
          )}
          {tracks.length > 0 && <TrackList tracks={tracks} lang={lang} title={title} />}
        </div>
      </div>
      {soundtrack.listen && (
        <iframe
          className="mt-[clamp(20px,3vw,32px)] h-[420px] w-full border border-hair-soft bg-ink-2"
          src={embedPath(soundtrack.listen)}
          title={lang === 'ar' ? `كل مقطوعات ${title} على Google Drive` : `All ${title} tracks on Google Drive`}
          loading="lazy"
          allow="autoplay; fullscreen"
        />
      )}
    </div>
  );
}

function TrackButton({ track, index, lang }) {
  const trackTitle = localized(track.t, lang);
  const source = track.driveId
    ? `https://drive.google.com/file/d/${encodeURIComponent(track.driveId)}/preview?autoplay=1`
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
      <iframe
        className="mt-[18px] h-[150px] w-full border-0 bg-ink-2 [&[hidden]]:hidden"
        data-ost-player=""
        title={lang === 'ar' ? `مشغل الموسيقى التصويرية: ${title}` : `${title} soundtrack player`}
        allow="autoplay; fullscreen"
        loading="lazy"
        hidden
      />
      <p
        className="mt-[.45em] min-h-[1.5em] text-[.8rem] text-t-46 aria-[invalid=true]:text-red-tx"
        data-ost-status=""
        role="status"
        aria-live="polite"
        data-error-en="This track player could not be loaded. Try opening the soundtrack folder in Google Drive."
        data-error-ar="تعذر تحميل مشغل هذه المقطوعة. جرّب فتح مجلد الموسيقى على Google Drive."
      >
        <LocalizedText en="Choose a track to load its player here." ar="اختر مقطوعة لعرض مشغلها هنا." />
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
      <h2 className={`${wlab} mb-[1.1em] text-gold`}><LocalizedText en="Poster" ar="البوستر" /></h2>
      <a className="group relative block max-w-[300px]" href={poster} data-lb="project-poster" aria-label={lang === 'ar' ? `عرض بوستر ${title}` : `View poster for ${title}`}>
        <Image width={600} height={850} sizes="300px" className="block h-auto w-full bg-ink-3 transition-opacity duration-500 ease-e2 group-hover:opacity-[.82]" src={poster} alt={title} />
        <span className={`${cta} ${ctaGold} mt-[.9em]`}><LocalizedText en="View Poster" ar="عرض البوستر" /></span>
      </a>
    </div>
  );
}

function ProjectMaterials({ project, lang }) {
  if (!project.soundtrack && !project.poster) return null;
  return (
    <section
      className={`${workWrap} mb-[clamp(64px,9vw,132px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] items-start gap-[clamp(24px,4vw,56px)] border-t border-hair-soft pt-[clamp(26px,3.6vw,48px)]`}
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
      <Image fill sizes="(max-width: 620px) 92vw, 320px" className="bg-ink-3 object-cover" src={poster} alt="" />
      <span className={`${play} [.playing_&]:hidden`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className={playIcon}><path d="M8 5v14l11-7z" /></svg>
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
          <Image fill sizes="(max-width: 620px) 92vw, 320px" className="bg-ink-3 object-contain" src={poster} alt="" />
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
    <section className={`${workWrap} my-[clamp(64px,9vw,132px)]`} id="episodes">
      <h2 className={`${d3} mb-[clamp(20px,3vw,38px)]`}><LocalizedText en="Episodes" ar="الحلقات" /></h2>
      <div className="mt-[1.6em] grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[clamp(18px,2.4vw,34px)]">
        {episodes.map((episode, index) => <EpisodeCard key={`${localized(episode.title, lang)}-${index}`} episode={episode} index={index} lang={lang} />)}
      </div>
    </section>
  );
}

function MediaGallery({ title, images, label, lang }) {
  if (!images?.length) return null;
  return (
    <section className={`${workWrap} my-[clamp(64px,9vw,132px)]`}>
      <h2 className={`${d3} mb-[clamp(20px,3vw,38px)]`}>{label}</h2>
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
      <div className={`${workWrap} pb-[clamp(72px,10vw,144px)] pt-0`}>
        <a className={`${cta} whitespace-nowrap`} href={`/${lang}/work`}><LocalizedText en="Back to All Work" ar="العودة إلى كل الأعمال" /></a>
      </div>
    </main>
  );
}
