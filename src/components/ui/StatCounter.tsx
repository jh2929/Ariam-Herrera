import React, { useEffect, useRef, useState } from 'react';
import { translations, type Language } from '../../data/i18n';
import { getInitialLanguage } from '../../utils/i18n';

interface StatCounterProps {
  index: number;
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label?: string;
  description?: string;
}

export const StatCounter: React.FC<StatCounterProps> = ({
  index,
  value,
  suffix = '',
  prefix = '',
  duration = 2000,
  label: fallbackLabel = '',
  description: fallbackDesc = '',
}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [currentLang, setCurrentLang] = useState<Language>('es');
  const ref = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const startTime = performance.now();
          const step = (currentTime: number) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.floor(easeOutProgress * value);

            setCount(currentVal);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCount(value);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [value, duration, hasAnimated]);

  const statInfo = translations[currentLang]?.stats?.items?.[index];
  const label = statInfo?.label || fallbackLabel;
  const description = statInfo?.description || fallbackDesc;

  return (
    <div
      ref={ref}
      className="group relative rounded-2xl bg-white border border-border p-6 sm:p-8 shadow-subtle hover:border-brand-300 transition-all duration-300 flex flex-col justify-between"
    >
      <div className="flex items-baseline gap-1">
        {prefix && (
          <span className="text-2xl sm:text-3xl font-bold text-brand-600">
            {prefix}
          </span>
        )}
        <span className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-content-primary tracking-tight font-display">
          {hasAnimated ? count : value}
        </span>
        {suffix && (
          <span className="text-3xl sm:text-4xl font-extrabold text-brand-500 font-display">
            {suffix}
          </span>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-border/60">
        <h3 className="text-base sm:text-lg font-bold text-content-primary">
          {label}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-content-muted leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
