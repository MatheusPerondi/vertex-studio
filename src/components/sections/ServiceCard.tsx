import { useTranslation } from 'react-i18next';
import { Check, ArrowRight } from 'lucide-react';
import type { Service } from '@/data/services';
import { formatPrice, cn } from '@/lib/utils';
import { useLang } from '@/hooks/useLang';
import { ROUTES } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

export function ServiceCard({ service }: { service: Service }) {
  const { t } = useTranslation();
  const { lang } = useLang();
  const { key, icon: Icon, priceFrom, featured, features } = service;

  return (
    <article
      className={cn(
        'group card-surface relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1',
        featured
          ? 'border-primary/40 shadow-glow'
          : 'hover:border-primary/30 hover:shadow-glow'
      )}
    >
      {featured && (
        <span className="absolute right-5 top-5 rounded-full bg-brand-gradient px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
          {t('services.featured')}
        </span>
      )}

      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary transition-colors group-hover:border-primary/40">
        <Icon className="h-6 w-6" />
      </span>

      <h3 className="mt-5 font-display text-xl font-semibold text-white">
        {t(`services.items.${key}.title`)}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {t(`services.items.${key}.short`)}
      </p>

      {priceFrom !== null && (
        <div className="mt-5 flex items-baseline gap-1.5">
          <span className="text-xs text-subtle">{t('services.priceFrom')}</span>
          <span className="font-display text-2xl font-bold text-white">
            {formatPrice(priceFrom, lang)}
          </span>
        </div>
      )}

      <ul className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {t(`services.items.${key}.${f}`)}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex-1" />
      <Button
        to={ROUTES.contact}
        variant={featured ? 'primary' : 'secondary'}
        size="sm"
        className="w-full"
      >
        {t('cta.quote')}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </article>
  );
}
