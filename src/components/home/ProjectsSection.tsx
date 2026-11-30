import Reveal from '@components/Reveal';
import SectionHeader from '@components/motion/SectionHeader';
import SectionLabel from '@components/motion/SectionLabel';
import { urbiShowcaseEnabled } from '@/config/features';
import { getFeaturedProject } from '@/services/projectService';
import { useTranslation } from 'react-i18next';
import UrbiShowcase from './UrbiShowcase';

/** Dots orbiting a seed: the "ideas in incubation" visual. Smaller on phones. */
function IncubationOrbit() {
  return (
    <div className="relative h-32 w-32 shrink-0 md:h-48 md:w-48" aria-hidden="true">
      <div className="border-proxio-dark-border absolute inset-0 rounded-full border border-dashed" />
      <div className="border-proxio-dark-border absolute inset-8 rounded-full border border-dashed" />
      <div className="orbit absolute inset-0">
        <span className="bg-proxio-accent absolute top-0 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_12px] shadow-blue-500/60" />
        <span className="absolute bottom-[14%] left-[7%] h-2 w-2 rounded-full bg-blue-300" />
      </div>
      <div className="orbit-reverse absolute inset-8">
        <span className="absolute top-1/2 right-0 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400" />
      </div>
      <div className="from-proxio-accent absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br to-blue-400 shadow-lg shadow-blue-600/30" />
    </div>
  );
}

/** A short card for Urbi while it keeps a low profile (the full showcase is behind a flag). */
function UrbiTeaser() {
  const { t } = useTranslation();
  const project = getFeaturedProject();

  return (
    <div className="bg-proxio-dark border-proxio-dark-border max-w-3xl rounded-3xl border p-8 md:p-12">
      <div className="bg-proxio-darker text-proxio-accent border-proxio-dark-border mb-6 inline-flex w-max items-center rounded-full border px-3 py-1 text-xs font-medium">
        <span
          className="bg-proxio-accent mr-2 inline-flex h-2 w-2 rounded-full"
          aria-hidden="true"
        />
        {t(`projects.status.${project.status}`)}
      </div>
      <h3 className="text-proxio-text-main mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {project.title}
      </h3>
      <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-600">
        {t('projects.urbi.teaser')}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="bg-proxio-darker text-proxio-text-muted border-proxio-dark-border rounded-md border px-3 py-1 font-mono text-xs"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection({ index }: { index: string }) {
  const { t } = useTranslation();

  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={index}
          label={t('projects.title')}
          title={t('projects.headline')}
          subtitle={t('projects.description')}
        />

        {!urbiShowcaseEnabled && (
          <div className="mb-24">
            <Reveal>
              <SectionLabel className="mb-6">{t('projects.featured')}</SectionLabel>
            </Reveal>
            <Reveal>
              <UrbiTeaser />
            </Reveal>
          </div>
        )}
      </div>

      {/* The full presentation, with its screens and playable demo, runs edge to edge */}
      {urbiShowcaseEnabled && (
        <div className="mb-24">
          <UrbiShowcase />
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionLabel className="mb-6">{t('projects.next.label')}</SectionLabel>
        </Reveal>
        <Reveal>
          <div
            className={`border-proxio-dark-border flex flex-col items-center gap-10 rounded-3xl border border-dashed p-8 md:flex-row md:p-12 ${urbiShowcaseEnabled ? '' : 'max-w-3xl'}`}
          >
            <IncubationOrbit />
            <div>
              <h3 className="text-proxio-text-main mb-4 text-3xl font-extrabold">
                {t('projects.next.title')}
              </h3>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                {t('projects.next.desc')}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
