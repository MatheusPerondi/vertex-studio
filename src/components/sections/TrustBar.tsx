import { useTranslation } from 'react-i18next';
import { ShieldCheck, Gauge, Search, Smartphone, Headphones } from 'lucide-react';

const ITEMS = [
  { key: 'premium', icon: ShieldCheck },
  { key: 'performance', icon: Gauge },
  { key: 'seo', icon: Search },
  { key: 'responsive', icon: Smartphone },
  { key: 'support', icon: Headphones },
];

export function TrustBar() {
  const { t } = useTranslation();

  return (
    <div className="border-y border-white/10 bg-white/[0.02]">
      <div className="container-px py-6">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
          {ITEMS.map(({ key, icon: Icon }) => (
            <div key={key} className="flex items-center gap-2 text-sm text-muted">
              <Icon className="h-4 w-4 text-primary/80" />
              <span className="font-medium">{t(`trust.items.${key}`)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
