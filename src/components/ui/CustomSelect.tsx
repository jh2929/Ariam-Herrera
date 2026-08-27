import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface CustomSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  value,
  options,
  onChange,
  placeholder = 'Selecciona una opción',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedOption = value || options[0] || '';

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-xs font-semibold text-content-primary mb-1.5">
        {label}
      </label>

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm text-left transition-all duration-200 cursor-pointer select-none ${
          isOpen
            ? 'bg-white border-brand-500 ring-2 ring-brand-100 shadow-subtle'
            : 'bg-background-subtle hover:bg-white border-border hover:border-brand-300'
        }`}
      >
        <span className={`truncate ${selectedOption ? 'text-content-primary font-medium' : 'text-content-muted'}`}>
          {selectedOption || placeholder}
        </span>
        <div
          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ml-2 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-brand-600' : 'text-content-muted'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      {/* Animated Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-2xl border border-border shadow-float py-1.5 max-h-56 overflow-y-auto animate-fade-up">
          <ul role="listbox" className="space-y-0.5 px-1.5">
            {options.map((option) => {
              const isSelected = option === selectedOption;
              return (
                <li
                  key={option}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium cursor-pointer transition-colors select-none ${
                    isSelected
                      ? 'bg-brand-50 text-brand-700 font-semibold'
                      : 'text-content-secondary hover:bg-background-subtle hover:text-content-primary'
                  }`}
                >
                  <span className="truncate pr-2">{option}</span>
                  {isSelected && (
                    <Check className="w-4 h-4 text-brand-600 shrink-0" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};
