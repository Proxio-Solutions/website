import { gsap, motion, MOTION_OK, useGSAP } from '@/lib/gsap';
import { Link } from '@components/LocalizedLink';
import SectionHeader from '@components/motion/SectionHeader';
import SpotlightCard from '@components/motion/SpotlightCard';
import { ArrowRight, Check } from 'lucide-react';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { revealServiceCards, serviceIllustrations } from './serviceCards';

const serviceKeys = ['web', 'mobile', 'consulting'] as const;

/**
 * Where each card's action leads: the brief with the matching project type already chosen.
 * Web stays open, because the brief asks whether it is a website or a web app.
 */
const briefLinks: Record<(typeof serviceKeys)[number], string> = {
  web: '/#contact',
  mobile: '/?type=mobile#contact',
  consulting: '/?type=consulting#contact',
};

export default function ServicesSection({ index }: { index: string }) {
  const { t } = useTranslation();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>('.service-card');
        revealServiceCards(cards);
        cards.forEach((card) => {
          gsap.from(card.querySelectorAll('.feature-item'), {
            x: -12,
            opacity: 0,
            duration: motion.duration.fast,
            stagger: motion.stagger.normal,
            ease: motion.ease.out,
            scrollTrigger: { trigger: card, start: 'top 70%' },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="services"
      className="bg-proxio-dark border-proxio-dark-border scroll-mt-20 border-y py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={index}
          label={t('home.services.label')}
          title={t('home.services.title')}
          subtitle={t('home.services.subtitle')}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {serviceKeys.map((key) => {
            const Illustration = serviceIllustrations[key];
            const features = t(`services.items.${key}.features`, {
              returnObjects: true,
            }) as string[];
            return (
              // The anchor sits on a wrapper the entrance animation never moves, so links land exactly
              <div key={key} id={`service-${key}`} className="scroll-mt-20">
                <div className="service-card h-full">
                  <SpotlightCard className="group bg-proxio-darker border-proxio-dark-border flex h-full flex-col rounded-2xl border p-6 sm:p-8">
                    <div
                      className="bg-proxio-dark border-proxio-dark-border mb-6 h-28 rounded-xl border p-4 sm:h-44"
                      aria-hidden="true"
                    >
                      <Illustration />
                    </div>
                    <h3 className="text-proxio-text-main mb-4 text-2xl font-bold">
                      {t(`services.items.${key}.title`)}
                    </h3>
                    <p className="text-proxio-text-muted mb-6 leading-relaxed">
                      {t(`services.items.${key}.desc`)}
                    </p>
                    <ul className="border-proxio-dark-border mt-auto space-y-3 border-t pt-6">
                      {features.map((feature) => (
                        <li
                          key={feature}
                          className="feature-item text-proxio-text-main flex items-center gap-3 text-sm font-medium"
                        >
                          <span className="bg-proxio-accent/10 text-proxio-accent flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                            <Check className="h-3 w-3" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={briefLinks[key]}
                      className="text-proxio-accent hover:text-proxio-accent-hover group/cta mt-4 inline-flex w-max items-center gap-1.5 py-3 text-sm font-bold"
                    >
                      {t('services.cardCta')}
                      {/* Three links share the visible label: name the service for screen readers */}
                      <span className="sr-only">: {t(`services.items.${key}.title`)}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
                    </Link>
                  </SpotlightCard>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
