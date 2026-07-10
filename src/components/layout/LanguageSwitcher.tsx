import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

const OPTIONS = [
  { code: 'pt', flag: '🇧🇷', label: 'PT' },
  { code: 'en', flag: '🇺🇸', label: 'EN' },
] as const;

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n } = useTranslation();
  const active = i18n.resolvedLanguage === 'en' ? 'en' : 'pt';

  return (
    <div
      className={cn(
        'relative inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md',
        className
      )}
      role="group"
      aria-label="Language selector"
    >
      {OPTIONS.map((opt) => {
        const isActive = active === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => i18n.changeLanguage(opt.code)}
            aria-pressed={isActive}
            className={cn(
              'relative z-10 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-200',
              isActive ? 'text-white' : 'text-subtle hover:text-white'
            )}
          >
            {isActive && (
              <span className="absolute inset-0 -z-10 rounded-full bg-brand-gradient opacity-90" />
            )}
            <span aria-hidden className="text-sm leading-none">
              {opt.flag}
            </span>
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
