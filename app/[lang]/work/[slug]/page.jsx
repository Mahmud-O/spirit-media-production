import Script from 'next/script';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectDetails from '@/components/pages/ProjectDetails';
import { SPIRIT_WORKS } from '@/content/work-data';
import '@/app/styles/style.css';
import '@/app/styles/bridge.css';

// Every project is a real static route (/en/work/<slug>) instead of a query
// string on the list page. That keeps /work static and gives each film its own
// indexable URL. Unknown slugs fall through to notFound() below.
export function generateStaticParams() {
  return SPIRIT_WORKS.map((project) => ({ slug: project.id }));
}

async function getProject({ params }) {
  const { lang, slug } = await params;
  const project = SPIRIT_WORKS.find((item) => item.id === slug);
  return { lang, project };
}

export async function generateMetadata({ params }) {
  const { lang, project } = await getProject({ params });
  if (!project) return {};
  const title = project.title[lang] || project.title.en || project.title.ar;
  const description = project.desc?.[lang] || project.desc?.en ||
    project.synopsis?.[lang] || project.synopsis?.en || '';
  return {
    title: `${title} | Spirit Media Production`,
    description,
  };
}

export default async function WorkProjectPage({ params }) {
  const { lang, project } = await getProject({ params });
  if (!project) notFound();

  return (
    <>
      <a className="skip" href="#main"><span data-l="en">Skip to content</span><span data-l="ar">تخطَّ إلى المحتوى</span></a>
      <Header lang={lang} current="work" solid />
      <ProjectDetails lang={lang} project={project} />
      <Footer lang={lang} layout="work" />
      <Script src="/assets/js/spirit-work.js" strategy="afterInteractive" />
    </>
  );
}
