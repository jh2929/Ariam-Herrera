import React, { useState, useEffect } from 'react';
import { X, Calendar, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/helpers';
import { translations, type Language } from '../../data/i18n';
import { getInitialLanguage } from '../../utils/i18n';
import { CustomSelect } from './CustomSelect';

export const ModalBooking: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [currentLang, setCurrentLang] = useState<Language>('es');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    level: '',
    goal: '',
    schedulePreference: '',
    message: '',
  });

  useEffect(() => {
    const lang = getInitialLanguage();
    setCurrentLang(lang);

    const handleOpen = () => {
      setIsOpen(true);
      setStep('form');
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ lang: Language }>;
      if (customEvent.detail?.lang) {
        setCurrentLang(customEvent.detail.lang);
      }
    };

    window.addEventListener('open-booking-modal', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('language-change', handleLangChange);

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-open-booking]');
      if (target) {
        e.preventDefault();
        setIsOpen(true);
        setStep('form');
      }
    };
    document.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('open-booking-modal', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('language-change', handleLangChange);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const t = translations[currentLang]?.modal || translations.es.modal;

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedLevel = formData.level || t.levels[0];
    const selectedGoal = formData.goal || t.goals[0];
    const selectedSchedule = formData.schedulePreference || t.schedules[0];

    // Formateo y enlace directo para confirmación inmediata por WhatsApp
    const greeting = currentLang === 'es' ? '¡Hola Ariam!' : 'Hello Ariam!';
    const intro =
      currentLang === 'es'
        ? 'Deseo agendar mi Clase de Diagnóstico Gratuita:'
        : 'I want to schedule my Free English Assessment:';

    const formattedMessage = `${greeting} 👋\n\n${intro}\n• *${t.nameLabel.replace('*', '')}:* ${formData.name}\n• *${t.emailLabel.replace('*', '')}:* ${formData.email}\n• *${t.phoneLabel.replace('*', '')}:* ${formData.phone}\n• *${t.levelLabel}:* ${selectedLevel}\n• *${t.goalLabel}:* ${selectedGoal}\n• *${t.scheduleLabel}:* ${selectedSchedule}\n${formData.message ? `• *Notas:* ${formData.message}` : ''}\n\n${currentLang === 'es' ? '¡Espero con entusiasmo nuestra primera sesión!' : 'Looking forward to our first session!'}`;

    const waLink = buildWhatsAppLink(formattedMessage);
    setStep('success');

    setTimeout(() => {
      window.open(waLink, '_blank', 'noopener,noreferrer');
    }, 600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-booking-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-content-primary/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-float border border-border overflow-hidden z-10 my-8 transition-all animate-fade-up">
        {/* Header Ribbon */}
        <div className="bg-brand-500 text-white px-6 sm:px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-white">
              <Calendar className="w-4 h-4 text-emerald-200" />
            </div>
            <div>
              <h3 id="modal-booking-title" className="text-lg font-bold text-white leading-tight">
                {t.title}
              </h3>
              <p className="text-xs text-brand-100">
                {t.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close modal"
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-content-primary mb-1.5">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maria Gonzalez"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background-subtle focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-content-primary mb-1.5">
                    {t.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="maria@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background-subtle focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-content-primary mb-1.5">
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+58 414 000 0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background-subtle focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm outline-none transition-all"
                  />
                </div>

                {/* Custom Aesthetic Level Dropdown */}
                <CustomSelect
                  label={t.levelLabel}
                  value={formData.level || t.levels[0]}
                  options={t.levels}
                  onChange={(val) => setFormData({ ...formData, level: val })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Custom Aesthetic Goal Dropdown */}
                <CustomSelect
                  label={t.goalLabel}
                  value={formData.goal || t.goals[0]}
                  options={t.goals}
                  onChange={(val) => setFormData({ ...formData, goal: val })}
                />

                {/* Custom Aesthetic Schedule Dropdown */}
                <CustomSelect
                  label={t.scheduleLabel}
                  value={formData.schedulePreference || t.schedules[0]}
                  options={t.schedules}
                  onChange={(val) => setFormData({ ...formData, schedulePreference: val })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1.5">
                  {t.notesLabel}
                </label>
                <textarea
                  rows={2}
                  placeholder={t.notesPlaceholder}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background-subtle focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-sm outline-none transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-brand-500 hover:bg-brand-hover shadow-subtle transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.submitBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-center text-[11px] text-content-muted mt-2">
                  {t.privacyNote}
                </p>
              </div>
            </form>
          ) : (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto animate-pulse-subtle">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-bold text-content-primary">
                {t.successTitle}, {formData.name}!
              </h4>
              <p className="text-sm text-content-secondary max-w-md mx-auto leading-relaxed">
                {t.successMsg}
              </p>
              <div className="pt-4">
                <a
                  href={buildWhatsAppLink(
                    `Hello Ariam, my name is ${formData.name}. I just requested my free English assessment lesson!`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-500 hover:bg-brand-hover text-white font-bold rounded-xl shadow-subtle transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.openWhatsAppBtn}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
