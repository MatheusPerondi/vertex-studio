import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import pt from './locales/pt.json';
import en from './locales/en.json';

export const SUPPORTED_LANGUAGES = ['pt', 'en'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pt: { translation: pt },
      en: { translation: en },
    },
    fallbackLng: 'pt',
    supportedLngs: SUPPORTED_LANGUAGES,
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'vertex-lang',
      caches: ['localStorage'],
    },
    returnNull: false,
  });

// Keep <html lang> in sync for SEO/accessibility.
const applyHtmlLang = (lng: string) => {
  document.documentElement.lang = lng === 'pt' ? 'pt-BR' : 'en';
};
applyHtmlLang(i18n.resolvedLanguage ?? 'pt');
i18n.on('languageChanged', applyHtmlLang);

export default i18n;
