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
  if (!image) return <div className="project-hero__fallback" aria-hidden="true"><span className="plate-ring" /><span className="plate-n">{project.year || 'SP'}</span></div>;

  const isPoster = !!poster && image === poster;
  return <img className={`project-hero__image${isPoster ? ' project-hero__image--poster' : ''}`} src={image} alt={title} fetchPriority="high" decoding="async" />;
}

function ProjectHero({ project, lang }) {
  const title = localized(project.title, lang);
  const category = localized(project.category, lang);
  const watchHref = project.embed ? '#film' : mediaPath(project.watch);
  return (
    <section className="project-hero" id="top">
      <ProjectCover project={project} title={title} lang={lang} />
      <div className="project-hero__shade" aria-hidden="true" />
      <div className="wrap project-hero__inner">
        <nav className="crumb" aria-label={lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}>
          <a href={`/${lang}/work`}><LocalizedText en="All Work" ar="كل الأعمال" /></a>
          <span aria-hidden="true">/</span><span aria-current="page">{title}</span>
        </nav>
        <div className="project-hero__copy">
          <div className="project-hero__meta">
            {category && <span className="lab lab--gold">{category}</span>}
            {project.year && <span className="lab">{project.year}</span>}
          </div>
          <h1 className="d1">{title}</h1>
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
    <div className="ctas project-hero__actions">
      {watchHref && <a className="cta cta--solid" href={watchHref} {...(project.embed ? {} : { target: '_blank', rel: 'noopener noreferrer' })}><LocalizedText en="Watch" ar="مشاهدة" /></a>}
      {promo && <a className="cta" href="#promo"><LocalizedText en="View Promo" ar="مشاهدة البرومو" /></a>}
    </div>
  );
}

function ProjectOverview({ project, lang }) {
  const synopsis = localized(project.synopsis, lang) || localized(project.desc, lang);
  const role = localized(project.role, lang);
  const division = localized(SPIRIT_DIVISIONS.find((item) => item.id === project.division)?.title, lang);
  return (
    <section className="project-overview wrap">
      <div className="project-overview__story">
        <h2 className="d3"><LocalizedText en="The Story" ar="عن المشروع" /></h2>
        {synopsis && <p className="body body--lg">{synopsis}</p>}
        {project.note && <p className="body project-note">{localized(project.note, lang)}</p>}
      </div>
      <dl className="values project-overview__facts">
        {project.year && <Credit label={<LocalizedText en="Year" ar="السنة" />} value={project.year} />}
        {division && <Credit label={<LocalizedText en="Division" ar="القسم" />} value={division} />}
        {role && <Credit label={<LocalizedText en="Role" ar="الدور" />} value={role} />}
        <Credit label={<LocalizedText en="Production" ar="الإنتاج" />} value="Spirit Media Production" />
      </dl>
    </section>
  );
}

function Credit({ label, value }) {
  return <div className="value"><dt className="n">{label}</dt><dd>{value}</dd></div>;
}

function ProjectPlayer({ embed, title, image, ratio, id, frameClassName = '', label, year }) {
  const cover = mediaPath(image);
  return (
    <div id={id} className={`reel-frame${frameClassName ? ` ${frameClassName}` : ''}`} style={{ aspectRatio: ratio }} role="button" tabIndex="0" data-embed={embed} data-embed-title={title} aria-label={label}>
      {cover ? <img src={cover} alt="" loading="lazy" decoding="async" /> : <ProjectPlate year={year} />}
      <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
    </div>
  );
}

function ProjectFilm({ project, lang }) {
  if (!project.embed) return null;
  const title = localized(project.title, lang);
  const ratio = project.ratio || (project.portrait ? '9/16' : '16/9');
  return (
    <section className="project-film wrap" id="film" aria-label={title}>
      <ProjectPlayer embed={project.embed} title={title} image={project.hero || project.image} ratio={ratio} frameClassName={project.portrait ? 'reel-frame--v' : ''} label={lang === 'ar' ? `تشغيل ${title}` : `Play ${title}`} year={project.year} />
      {project.watch && <p className="reel-note"><a href={project.watch} target="_blank" rel="noopener noreferrer"><LocalizedText en="Open in a new tab" ar="فتح في تبويب جديد" /></a></p>}
    </section>
  );
}

function ProjectPromo({ project, lang }) {
  const embed = embedPath(project.promo);
  if (!embed) return null;
  const title = localized(project.title, lang);
  const ratio = project.ratio || (project.portrait ? '9/16' : '16/9');
  return (
    <section className="project-module project-promo wrap" id="promo" aria-label={lang === 'ar' ? `البرومو: ${title}` : `${title} promo`}>
      <h2 className="d3"><LocalizedText en="Promo" ar="البرومو" /></h2>
      <ProjectPlayer
        embed={embed}
        title={lang === 'ar' ? `البرومو: ${title}` : `${title} promo`}
        image={project.hero || project.image}
        ratio={ratio}
        frameClassName={project.portrait ? 'reel-frame--v' : ''}
        label={lang === 'ar' ? `تشغيل برومو ${title}` : `Play ${title} promo`}
        year={project.year}
      />
      <p className="reel-note"><a href={mediaPath(project.promo)} target="_blank" rel="noopener noreferrer"><LocalizedText en="Open in a new tab" ar="فتح في تبويب جديد" /></a></p>
    </section>
  );
}

function ProjectPlate({ year }) {
  return <span className="plate" aria-hidden="true"><span className="plate-ring" /><span className="plate-n">{year || 'SP'}</span></span>;
}

function ProjectSoundtrack({ soundtrack, project, lang }) {
  const cover = mediaPath(soundtrack.cover);
  const composer = localized(soundtrack.composer, lang);
  const title = localized(project.title, lang);
  const tracks = soundtrack.tracks || [];
  return (
    <div className="mod mod--ost">
      <h2 className="lab"><LocalizedText en="Soundtrack" ar="الموسيقى التصويرية" /></h2>
      <div className="ost">
        {cover && <figure className="ost-art"><img src={cover} alt="" loading="lazy" decoding="async" /></figure>}
        <div className="ost-body">
          {composer && <p className="ost-by"><span className="lab lab--gold"><LocalizedText en="Music by" ar="موسيقى" /></span> {composer}</p>}
          {tracks.length > 0 && <TrackList tracks={tracks} lang={lang} title={title} />}
        </div>
      </div>
      {soundtrack.listen && <p className="reel-note"><a href={soundtrack.listen} target="_blank" rel="noopener noreferrer"><LocalizedText en="Browse all tracks in Google Drive" ar="استعراض كل المقطوعات على Google Drive" /></a></p>}
    </div>
  );
}

function TrackButton({ track, index, lang }) {
  const trackTitle = localized(track.t, lang);
  const source = track.driveId
    ? `https://drive.google.com/file/d/${encodeURIComponent(track.driveId)}/preview?autoplay=1`
    : '';
  return (
    <li><button
      type="button" className={`ost-track${source ? ' ost-has' : ''}`}
      data-src={source || undefined} data-track-name={trackTitle}
      aria-label={`${lang === 'ar' ? 'تشغيل' : 'Play'} ${trackTitle}`} disabled={!source}
    >
      <span className="ost-n">{String(index + 1).padStart(2, '0')}</span>
      <span className="ost-t">{trackTitle}</span>
      {track.len && <span className="ost-l">{track.len}</span>}
      <svg className="ost-track__play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
    </button></li>
  );
}

function TrackList({ tracks, lang, title }) {
  return (
    <>
      <ol className="ost-list">
        {tracks.map((track, index) => <TrackButton key={`${localized(track.t, lang)}-${index}`} track={track} index={index} lang={lang} />)}
      </ol>
      <iframe
        className="ost-track-player"
        title={lang === 'ar' ? `مشغل الموسيقى التصويرية: ${title}` : `${title} soundtrack player`}
        allow="autoplay; fullscreen"
        loading="lazy"
        hidden
      />
      <p
        className="ost-status"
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
    <div className="mod mod--poster">
      <h2 className="lab"><LocalizedText en="Poster" ar="البوستر" /></h2>
      <a className="poster-dl" href={poster} data-lb="project-poster" aria-label={lang === 'ar' ? `عرض بوستر ${title}` : `View poster for ${title}`}>
        <img src={poster} alt={title} loading="lazy" decoding="async" />
        <span className="cta cta--gold"><LocalizedText en="View Poster" ar="عرض البوستر" /></span>
      </a>
    </div>
  );
}

function ProjectMaterials({ project, lang }) {
  if (!project.soundtrack && !project.poster) return null;
  return (
    <section className="mods project-mods wrap" aria-label={lang === 'ar' ? 'مواد إضافية' : 'Additional materials'}>
      {project.soundtrack && <ProjectSoundtrack soundtrack={project.soundtrack} project={project} lang={lang} />}
      <ProjectPoster project={project} lang={lang} />
    </section>
  );
}

function EpisodeCard({ episode, index, lang }) {
  const title = localized(episode.title, lang);
  const poster = mediaPath(episode.poster);
  const watch = mediaPath(episode.watch);
  return (
    <article className="ep">
      {poster && <a className="ep-art" href={watch || poster} target="_blank" rel="noopener noreferrer"><img src={poster} alt="" loading="lazy" decoding="async" /></a>}
      <div className="ep-body">
        <span className="ep-n">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="ep-t">{title}</h3>
        {episode.desc && <p className="body ep-d">{localized(episode.desc, lang)}</p>}
        <EpisodeLinks episode={episode} />
      </div>
    </article>
  );
}

function EpisodeLinks({ episode }) {
  const watch = mediaPath(episode.watch);
  const promo = mediaPath(episode.promo);
  return (
    <div className="ep-links">
      {watch && <a href={watch} target="_blank" rel="noopener noreferrer"><LocalizedText en="Watch Episode" ar="مشاهدة الحلقة" /></a>}
      {promo && <a href={promo} target="_blank" rel="noopener noreferrer"><LocalizedText en="View Promo" ar="مشاهدة البرومو" /></a>}
    </div>
  );
}

function ProjectEpisodes({ episodes, lang }) {
  if (!episodes.length) return null;
  return (
    <section className="project-module wrap" id="episodes">
      <h2 className="d3"><LocalizedText en="Episodes" ar="الحلقات" /></h2>
      <div className="eps project-episodes">{episodes.map((episode, index) => <EpisodeCard key={`${localized(episode.title, lang)}-${index}`} episode={episode} index={index} lang={lang} />)}</div>
    </section>
  );
}

function MediaGallery({ title, images, label, lang }) {
  if (!images?.length) return null;
  return (
    <section className="project-module wrap">
      <h2 className="d3">{label}</h2>
      <div className="project-gallery">
        {images.map((image, index) => <GalleryItem key={`${image}-${index}`} image={image} title={title} index={index} lang={lang} />)}
      </div>
    </section>
  );
}

function GalleryItem({ image, title, index, lang }) {
  const src = mediaPath(image);
  const label = lang === 'ar' ? `عرض الصورة ${index + 1} من ${title}` : `View still ${index + 1} from ${title}`;
  return <a href={src} data-lb="project-stills" aria-label={label}><img src={src} alt="" loading="lazy" decoding="async" /></a>;
}

export default function ProjectDetails({ lang, project }) {
  const title = localized(project.title, lang);
  return (
    <main id="main" className="project-detail">
      <ProjectHero project={project} lang={lang} />
      <ProjectOverview project={project} lang={lang} />
      <ProjectFilm project={project} lang={lang} />
      <ProjectPromo project={project} lang={lang} />
      <ProjectMaterials project={project} lang={lang} />
      <ProjectEpisodes episodes={project.episodes || []} lang={lang} />
      <MediaGallery title={title} images={project.gallery} label={localized({ en: 'Stills', ar: 'صور من الفيلم' }, lang)} lang={lang} />
      <MediaGallery title={title} images={project.bts} label={localized({ en: 'Behind the Scenes', ar: 'كواليس التصوير' }, lang)} lang={lang} />
      <div className="project-back wrap"><a className="cta" href={`/${lang}/work`}><LocalizedText en="Back to All Work" ar="العودة إلى كل الأعمال" /></a></div>
    </main>
  );
}
