import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ROUTES, whatsappLink } from '@/lib/constants';
import { useLang } from '@/hooks/useLang';
import { trackWhatsApp } from '@/lib/analytics';

export function Hero() {
  const { t } = useTranslation();
  const { lang } = useLang();

  return (
    <section className="relative overflow-hidden pb-16 pt-16 sm:pb-24 sm:pt-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-20 h-[560px] bg-grid-glow" />

      <div className="container-px relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Copy */}
          <div className="flex flex-col items-start gap-6">
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {t('hero.badge')}
            </motion.span>

            <motion.h1
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white text-balance sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              {t('hero.title_1')}{' '}
              <span className="heading-gradient">{t('hero.title_2')}</span>
            </motion.h1>

            <motion.p
              className="max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <Button to={ROUTES.contact} size="lg">
                {t('cta.quote')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button to={ROUTES.projects} size="lg" variant="secondary">
                {t('cta.viewProjects')}
              </Button>
            </motion.div>

            <motion.a
              href={whatsappLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp('hero')}
              className="group -mt-1 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              {t('hero.orWhatsapp')}
            </motion.a>

            <motion.dl
              className="mt-4 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              {[
                ['hero.stat_delivery', 'hero.stat_delivery_v'],
                ['hero.stat_perf', 'hero.stat_perf_v'],
                ['hero.stat_focus', 'hero.stat_focus_v'],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1">
                  <dd className="font-display text-lg font-bold text-white sm:text-xl">
                    {t(value)}
                  </dd>
                  <dt className="text-xs text-subtle">{t(label)}</dt>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Mockup */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroMockup() {
  const { t } = useTranslation();
  const [line1, line2] = t('hero.mock_headline').split('\n');

  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Browser window */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e0e10] shadow-card">
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
          <div className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-subtle">
            {t('hero.mock_url')}
          </div>
        </div>

        <div className="relative p-6 sm:p-8">
          <div aria-hidden className="absolute inset-0 bg-grid-glow opacity-70" />
          <div className="relative flex flex-col gap-5">
            <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-muted">
              {t('hero.mock_badge')}
            </span>
            <h3 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
              {line1}
              <br />
              <span className="text-muted">{line2}</span>
            </h3>
            <p className="max-w-xs text-sm text-muted">{t('hero.mock_sub')}</p>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-background">
                {t('hero.mock_cta')}
              </span>
              <span className="h-2 w-16 rounded-full bg-white/10" />
            </div>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="mb-2 h-6 w-6 rounded-lg bg-white/10" />
                  <div className="mb-1.5 h-1.5 w-full rounded-full bg-white/10" />
                  <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
