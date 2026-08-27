import React, { useState, useEffect, useCallback } from 'react';
import type { TestimonialItem } from '../../types';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';
import { translations, type Language } from '../../data/i18n';
import { getInitialLanguage } from '../../utils/i18n';

interface TestimonialSliderProps {
  testimonials?: TestimonialItem[];
}

export const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials: propItems }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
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

  const t = translations[currentLang]?.testimonials || translations.es.testimonials;
  const testimonials = t?.items || propItems || [];

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6500);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  const current = testimonials[currentIndex] || testimonials[0];
  if (!current) return null;

  return (
    <div
      className="relative w-full max-w-4xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative rounded-3xl bg-white border border-border p-6 sm:p-10 lg:p-12 shadow-subtle overflow-hidden transition-all duration-300">
        {/* Background subtle badge */}
        <div className="absolute top-6 right-6 sm:top-10 sm:right-10 text-brand-100/60 pointer-events-none">
          <Quote className="w-20 h-20 sm:w-28 sm:h-28 rotate-180" />
        </div>

        <div className="relative z-10">
          {/* Header with stars & program badge */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-1">
              {[...Array(current.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-amber-400 text-amber-400"
                />
              ))}
              <span className="ml-2 text-xs sm:text-sm font-bold text-content-primary">
                {t.verifiedResult}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
              {current.programTaken}
            </span>
          </div>

          {/* Testimonial Quote */}
          <blockquote className="text-lg sm:text-2xl text-content-primary font-medium leading-relaxed mb-8">
            "{current.quote}"
          </blockquote>

          {/* Author footer */}
          <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={current.avatar}
                alt={current.name}
                loading="lazy"
                decoding="async"
                width={56}
                height={56}
                className="w-14 h-14 rounded-full object-cover border-2 border-brand-100 shadow-subtle shrink-0"
              />
              <div>
                <h4 className="text-base sm:text-lg font-bold text-content-primary leading-tight">
                  {current.name}
                </h4>
                <p className="text-xs sm:text-sm text-content-muted">
                  {current.role} {current.company ? `• ${current.company}` : ''}
                </p>
                <p className="text-xs font-semibold text-brand-600 mt-0.5">
                  {currentLang === 'es' ? 'Resultado:' : 'Result:'} {current.outcome}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-border bg-background-subtle hover:bg-white hover:border-brand-300 text-content-primary flex items-center justify-center transition-all shadow-subtle active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-border bg-background-subtle hover:bg-white hover:border-brand-300 text-content-primary flex items-center justify-center transition-all shadow-subtle active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination indicators */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === idx
                ? 'w-8 bg-brand-500'
                : 'w-2 bg-border hover:bg-brand-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
