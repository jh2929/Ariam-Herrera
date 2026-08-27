import { translations, type Language, type TranslationSchema } from '../data/i18n';

export function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  const saved = localStorage.getItem('ariam_lang') as Language;
  if (saved === 'en' || saved === 'es') return saved;
  // Default to Spanish for regional relevance or browser default
  const browserLang = navigator.language?.toLowerCase();
  return browserLang.startsWith('es') ? 'es' : 'es';
}

export function setLanguagePreference(lang: Language) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('ariam_lang', lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent('language-change', { detail: { lang } }));
}

export function getTranslation(lang: Language): TranslationSchema {
  return translations[lang] || translations.es;
}
