import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

const ITEMS = ['q1', 'q2', 'q3', 'q4', 'q5'];

export function FAQ() {
  const { t } = useTranslation();
  const [open, setOpen] = useState<string | null>('q1');

  return (
    <Section id="faq">
      <SectionHeading eyebrow={t('faq.eyebrow')} title={t('faq.title')} />

      <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-3">
        {ITEMS.map((id, i) => {
          const isOpen = open === id;
          return (
            <Reveal key={id} delay={i * 0.05}>
              <div
                className={cn(
                  'card-surface overflow-hidden transition-colors duration-300',
                  isOpen && 'border-primary/30'
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {t(`faq.items.${id}.q`)}
                  </span>
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-primary transition-transform duration-300',
                      isOpen && 'rotate-45 bg-primary/10'
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted">
                        {t(`faq.items.${id}.a`)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
