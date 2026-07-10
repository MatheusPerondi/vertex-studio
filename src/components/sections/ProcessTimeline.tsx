import { useTranslation } from 'react-i18next';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { PROCESS_STEPS } from '@/data/process';
import { cn } from '@/lib/utils';

export function ProcessTimeline() {
  const { t } = useTranslation();

  return (
    <Section id="process" glow>
      <SectionHeading
        eyebrow={t('process.eyebrow')}
        title={t('process.title')}
        subtitle={t('process.subtitle')}
      />

      <div className="relative mx-auto mt-16 max-w-3xl">
        {/* Vertical line */}
        <div
          aria-hidden
          className="absolute left-6 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="flex flex-col gap-8 md:gap-12">
          {PROCESS_STEPS.map(({ key, icon: Icon }, i) => {
            const isRight = i % 2 === 1;
            return (
              <li key={key} className="relative">
                <Reveal direction={isRight ? 'left' : 'right'}>
                  <div
                    className={cn(
                      'grid items-center gap-4 md:grid-cols-2',
                      isRight && 'md:[direction:rtl]'
                    )}
                  >
                    {/* Node + connector on mobile */}
                    <div
                      className={cn(
                        'flex items-center gap-4 md:contents',
                      )}
                    >
                      <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface text-primary shadow-glow md:absolute md:left-1/2 md:-translate-x-1/2">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <div
                      className={cn(
                        'card-surface p-5 [direction:ltr]',
                        isRight ? 'md:mr-10 md:text-right' : 'md:ml-10'
                      )}
                    >
                      <div
                        className={cn(
                          'mb-1.5 flex items-center gap-2',
                          isRight && 'md:justify-end'
                        )}
                      >
                        <span className="text-xs font-bold text-primary">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {t(`process.steps.${key}.title`)}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted">
                        {t(`process.steps.${key}.desc`)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
