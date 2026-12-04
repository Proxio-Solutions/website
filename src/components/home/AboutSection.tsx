import Reveal from '@components/Reveal';
import ScrollHighlight from '@components/motion/ScrollHighlight';
import SectionHeader from '@components/motion/SectionHeader';
import SpotlightCard from '@components/motion/SpotlightCard';
import { Eye, Hammer, Lightbulb, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getTeamMembers } from '@/services/teamService';

const valueIcons = {
  craft: Hammer,
  partnership: Users,
  innovation: Lightbulb,
  transparency: Eye,
} as const;
const teamMembers = getTeamMembers();

/** "Diogo Santos" → "DS" */
function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/** Who we are: the mission, the story, what we value and the people behind it. */
export default function AboutSection({ index }: { index: string }) {
  const { t } = useTranslation();

  return (
    <section id="about">
      {/* Mission */}
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader
          index={index}
          label={t('about.mission.label')}
          title={t('about.mission.title')}
          subtitle={t('about.mission.desc')}
          className="mb-0"
        />
      </div>

      {/* Story: words light up while reading */}
      <div className="bg-proxio-dark border-proxio-dark-border border-y py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:px-8">
          <SectionHeader
            label={t('about.story.label')}
            title={t('about.story.title')}
            className="lg:sticky lg:top-28 lg:self-start"
          />
          <div className="space-y-8">
            <ScrollHighlight
              text={t('about.story.p1')}
              className="text-proxio-text-main text-xl leading-snug font-medium sm:text-3xl sm:font-semibold"
            />
            <ScrollHighlight
              text={t('about.story.p2')}
              className="text-proxio-text-main text-xl leading-snug font-medium sm:text-3xl sm:font-semibold"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader
          label={t('about.values.label')}
          title={t('about.values.title')}
          align="center"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {(Object.keys(valueIcons) as Array<keyof typeof valueIcons>).map((key, i) => {
            const Icon = valueIcons[key];
            return (
              <Reveal key={key} delay={(i % 2) * 100}>
                <SpotlightCard className="group bg-proxio-dark border-proxio-dark-border h-full rounded-2xl border p-8">
                  <div className="bg-proxio-accent/10 mb-6 inline-flex rounded-xl p-3">
                    <Icon className="text-proxio-accent h-6 w-6" />
                  </div>
                  <h3 className="text-proxio-text-main mb-2 text-xl font-bold">
                    {t(`about.values.${key}.title`)}
                  </h3>
                  <p className="text-proxio-text-muted leading-relaxed">
                    {t(`about.values.${key}.desc`)}
                  </p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Team */}
      <div className="bg-proxio-dark border-proxio-dark-border border-y py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label={t('about.team.label')}
            title={t('about.team.title')}
            align="center"
          />

          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-2">
            {teamMembers.map(({ id }, i) => {
              const name = t(`about.team.${id}.name`);
              return (
                <Reveal key={id} delay={i * 120}>
                  <SpotlightCard className="group bg-proxio-darker border-proxio-dark-border h-full rounded-2xl border p-8 text-center">
                    <div className="from-proxio-accent mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br to-blue-500 text-xl font-extrabold text-white shadow-lg shadow-blue-600/20">
                      {initials(name)}
                    </div>
                    <h3 className="text-proxio-text-main text-xl font-bold">{name}</h3>
                    <p className="text-proxio-accent mt-1 mb-3 text-sm font-semibold">
                      {t(`about.team.${id}.role`)}
                    </p>
                    <p className="text-proxio-text-muted text-sm leading-relaxed">
                      {t(`about.team.${id}.bio`)}
                    </p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
