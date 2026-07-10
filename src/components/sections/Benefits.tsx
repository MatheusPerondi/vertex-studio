import { useTranslation } from 'react-i18next';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { BENEFITS } from '@/data/benefits';

export function Benefits() {
  const { t } = useTranslation();

  return (
    <Section id="benefits">
      <SectionHeading
        eyebrow={t('benefits.eyebrow')}
        title={t('benefits.title')}
        subtitle={t('benefits.subtitle')}
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map(({ key, icon: Icon }, i) => (
          <Reveal key={key} delay={(i % 4) * 0.06} className="h-full">
            <article className="group hover-glow card-surface relative h-full overflow-hidden p-6">
              <div className="absolute inset-0 bg-card-glow opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex flex-col gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary transition-colors group-hover:border-primary/40">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  {t(`benefits.items.${key}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {t(`benefits.items.${key}.desc`)}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
