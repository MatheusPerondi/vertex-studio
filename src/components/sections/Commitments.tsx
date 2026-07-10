import { useTranslation } from 'react-i18next';
import { ShieldCheck, RefreshCw, Clock, MessageSquare, KeyRound, FileText, type LucideIcon } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const ITEMS: { key: string; icon: LucideIcon }[] = [
  { key: 'payment', icon: ShieldCheck },
  { key: 'revisions', icon: RefreshCw },
  { key: 'deadline', icon: Clock },
  { key: 'direct', icon: MessageSquare },
  { key: 'ownership', icon: KeyRound },
  { key: 'transparency', icon: FileText },
];

/** Risk-reversal section — honest commitments that lower the fear of hiring. */
export function Commitments() {
  const { t } = useTranslation();

  return (
    <Section id="commitments">
      <SectionHeading
        eyebrow={t('guarantees.eyebrow')}
        title={t('guarantees.title')}
        subtitle={t('guarantees.subtitle')}
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map(({ key, icon: Icon }, i) => (
          <Reveal key={key} delay={(i % 3) * 0.06} className="h-full">
            <article className="card-surface flex h-full items-start gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-base font-semibold text-white">
                  {t(`guarantees.items.${key}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {t(`guarantees.items.${key}.desc`)}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
