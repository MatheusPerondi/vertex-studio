import { useTranslation } from 'react-i18next';
import { Target, Gem, ShieldCheck, Handshake } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHeader } from '@/components/common/PageHeader';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { FinalCTA } from '@/components/sections/FinalCTA';

const VALUES = [
  { key: 'clarity', icon: Target },
  { key: 'quality', icon: Gem },
  { key: 'honesty', icon: ShieldCheck },
  { key: 'partnership', icon: Handshake },
];

export default function About() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t('seo.about.title')} description={t('seo.about.desc')} path="/sobre" />
      <PageHeader
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        subtitle={t('about.lead')}
      />

      <Section>
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="flex flex-col gap-5 text-base leading-relaxed text-muted">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="card-surface relative overflow-hidden p-8">
              <div aria-hidden className="absolute inset-0 bg-card-glow" />
              <div className="relative flex flex-col gap-3">
                <h2 className="font-display text-xl font-semibold text-white">
                  {t('about.philosophyTitle')}
                </h2>
                <p className="text-base leading-relaxed text-muted">{t('about.philosophy')}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-20 max-w-5xl">
          <Reveal>
            <h2 className="mb-8 text-center font-display text-2xl font-bold text-white sm:text-3xl">
              {t('about.valuesTitle')}
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {VALUES.map(({ key, icon: Icon }, i) => (
              <Reveal key={key} delay={(i % 2) * 0.08}>
                <article className="card-surface flex gap-4 p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {t(`about.values.${key}.title`)}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {t(`about.values.${key}.desc`)}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
