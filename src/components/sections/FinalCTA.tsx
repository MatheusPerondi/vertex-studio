import { useTranslation } from 'react-i18next';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { ROUTES, whatsappLink } from '@/lib/constants';
import { useLang } from '@/hooks/useLang';
import { trackWhatsApp } from '@/lib/analytics';

export function FinalCTA() {
  const { t } = useTranslation();
  const { lang } = useLang();

  return (
    <section className="container-px py-20 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/60 px-6 py-14 text-center shadow-card sm:px-12 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-64 w-[120%] -translate-x-1/2 bg-grid-glow" />
            <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-secondary/20 blur-3xl" />
          </div>

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <span className="eyebrow">{t('finalCta.eyebrow')}</span>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-5xl">
              {t('finalCta.title')}
            </h2>
            <p className="max-w-xl text-base text-muted text-pretty sm:text-lg">
              {t('finalCta.subtitle')}
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <Button to={ROUTES.contact} size="lg">
                {t('finalCta.primary')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp('final-cta')}
                size="lg"
                variant="secondary"
              >
                <MessageCircle className="h-4 w-4" />
                {t('cta.talkWhatsapp')}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
