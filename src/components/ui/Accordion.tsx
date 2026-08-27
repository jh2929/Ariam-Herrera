import React, { useState, useEffect } from 'react';
import type { FAQItem } from '../../types';
import { ChevronDown } from 'lucide-react';
import { translations, type Language } from '../../data/i18n';
import { getInitialLanguage } from '../../utils/i18n';

interface AccordionProps {
  items?: FAQItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items: propItems }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [currentLang, setCurrentLang] = useState<Language>('es');

  useEffect(() => {
    setCurrentLang(getInitialLanguage());

    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ lang: Language }>;
      if (customEvent.detail?.lang) {
        setCurrentLang(customEvent.detail.lang);
      }
    };

    window.addEventListener('language-change', handleLangChange);
    return () => window.removeEventListener('language-change', handleLangChange);
  }, []);

  const items = translations[currentLang]?.faq?.items || propItems || [];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 w-full">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? 'bg-white border-brand-300 shadow-subtle'
                : 'bg-white/80 hover:bg-white border-border'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${item.id}`}
              id={`faq-question-${item.id}`}
              className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left transition-colors cursor-pointer select-none"
            >
              <span className="text-base sm:text-lg font-semibold text-content-primary tracking-tight">
                {item.question}
              </span>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  isOpen
                    ? 'bg-brand-100 text-brand-700 rotate-180'
                    : 'bg-background-muted text-content-muted hover:text-content-primary'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            <div
              id={`faq-answer-${item.id}`}
              role="region"
              aria-labelledby={`faq-question-${item.id}`}
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0 pointer-events-none'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-sm sm:text-base text-content-secondary leading-relaxed border-t border-border/40">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
