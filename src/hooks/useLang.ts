import { useTranslation } from 'react-i18next';
import type { Localized } from '@/data/projects';

/** Helpers around the active language, including a picker for localized data objects. */
export function useLang() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'pt';

  const pick = (value: Localized) => value[lang];

  return { lang, pick };
}
