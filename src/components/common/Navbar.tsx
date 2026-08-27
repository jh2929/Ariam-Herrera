import React, { useState, useEffect } from 'react';
import { siteConfig } from '../../config/site.config';
import { Menu, X, Calendar, Globe } from 'lucide-react';
import { translations, type Language } from '../../data/i18n';
import { getInitialLanguage, setLanguagePreference } from '../../utils/i18n';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<Language>('es');

  useEffect(() => {
    const initial = getInitialLanguage();
    setCurrentLang(initial);

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ lang: Language }>;
      if (customEvent.detail?.lang) {
        setCurrentLang(customEvent.detail.lang);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('language-change', handleLangChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('language-change', handleLangChange);
    };
  }, []);

  const toggleLanguage = () => {
    const nextLang: Language = currentLang === 'es' ? 'en' : 'es';
    setCurrentLang(nextLang);
    setLanguagePreference(nextLang);
  };

  const openBookingModal = () => {
    setMobileMenuOpen(false);
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  const t = translations[currentLang]?.nav || translations.es.nav;

  const navItems = [
    { title: t.home, href: '#home' },
    { title: t.about, href: '#about' },
    { title: t.experience, href: '#experience' },
    { title: t.services, href: '#services' },
    { title: t.process, href: '#process' },
    { title: t.plans || (currentLang === 'es' ? 'Planes' : 'Plans'), href: '#pricing-plans' },
    { title: t.faq, href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 bg-white/90 backdrop-blur-md border-b border-border/80 shadow-subtle'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white font-bold text-lg shadow-subtle group-hover:scale-105 transition-transform duration-200">
              AH
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold text-content-primary tracking-tight font-display flex items-center gap-1.5">
                {siteConfig.name}
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </span>
              <span className="text-[11px] font-medium text-content-muted tracking-wide">
                {t.englishTeacher}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className={`hidden lg:flex items-center gap-1 transition-all duration-300 ${
              isScrolled
                ? 'bg-transparent border-transparent shadow-none px-0 py-0'
                : 'bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/80 shadow-subtle'
            }`}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 text-xs sm:text-sm font-medium text-content-secondary hover:text-brand-600 hover:bg-brand-50 rounded-full transition-all duration-150"
              >
                {item.title}
              </a>
            ))}
          </nav>

          {/* Right Action Button & Language Switcher */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Discreet Language Switcher Button */}
            <button
              type="button"
              onClick={toggleLanguage}
              title={`Switch language / Cambiar a ${currentLang === 'es' ? 'English' : 'Español'}`}
              aria-label="Toggle language between English and Spanish"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-border bg-white/80 hover:bg-white text-content-secondary hover:text-brand-600 hover:border-brand-300 shadow-subtle transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-brand-600" />
              <span className="uppercase tracking-wider">
                {currentLang === 'es' ? 'ES' : 'EN'}
              </span>
              <span className="text-[10px] text-content-muted font-normal">
                / {currentLang === 'es' ? 'EN' : 'ES'}
              </span>
            </button>

            {/* Book a lesson CTA */}
            <button
              type="button"
              onClick={openBookingModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-brand-500 hover:bg-brand-hover shadow-subtle hover:border-brand-400 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-200" />
              <span>{t.bookLesson}</span>
            </button>
          </div>

          {/* Mobile Menu & Language Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-border bg-white text-content-primary shadow-subtle"
            >
              <Globe className="w-3 h-3 text-brand-600" />
              <span className="uppercase">{currentLang}</span>
            </button>

            <button
              type="button"
              onClick={openBookingModal}
              className="sm:hidden px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-brand-500 hover:bg-brand-hover shadow-subtle"
            >
              {currentLang === 'es' ? 'Clase' : 'Book'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="p-2 rounded-xl border border-border bg-white text-content-primary hover:bg-background-subtle transition-colors shadow-subtle"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 rounded-2xl bg-white border border-border p-4 shadow-float animate-fade-up">
            <nav className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-content-secondary hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-colors"
                >
                  {item.title}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-border flex flex-col gap-2">
                <button
                  type="button"
                  onClick={openBookingModal}
                  className="w-full py-3 rounded-xl text-sm font-bold text-white bg-brand-500 hover:bg-brand-hover flex items-center justify-center gap-2 shadow-subtle"
                >
                  <Calendar className="w-4 h-4 text-emerald-200" />
                  <span>{t.bookLesson}</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
