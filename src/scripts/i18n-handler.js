import { translations } from '../data/i18n';

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => {
    if (acc === undefined || acc === null) return undefined;
    return acc[part];
  }, obj);
}

export function updatePageLanguage(lang) {
  const t = translations[lang] || translations.es;
  document.documentElement.lang = lang;

  // Update plain text nodes
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    const value = getNestedValue(t, key);
    if (value !== undefined && typeof value === 'string') {
      el.textContent = value;
    }
  });

  // Update HTML nodes if any
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (!key) return;
    const value = getNestedValue(t, key);
    if (value !== undefined && typeof value === 'string') {
      el.innerHTML = value;
    }
  });
}

// Initialize on DOM ready and listen for changes
if (typeof window !== 'undefined') {
  const initLang = localStorage.getItem('ariam_lang') || 'es';
  document.addEventListener('DOMContentLoaded', () => {
    updatePageLanguage(initLang);
  });

  window.addEventListener('language-change', (e) => {
    const lang = e.detail?.lang || 'es';
    updatePageLanguage(lang);
  });
}
