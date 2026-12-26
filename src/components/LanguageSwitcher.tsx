import React from 'react';
import type { Language } from '../config/weddingConfig';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (lang: Language) => void;
  className?: string;
}

/**
 * Bilingual Language Switcher (STRICTLY English & Hindi only).
 * Switches all text instantly without reloading the page.
 */
export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  language,
  onChange,
  className = '',
}) => {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full border border-gold/55 bg-ivory/95 p-1 shadow-soft ${className}`}
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-display tracking-[0.12em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          language === 'en'
            ? 'bg-sienna text-ivory shadow-sm'
            : 'text-ink/80 hover:text-sienna'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('hi')}
        aria-pressed={language === 'hi'}
        className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-hindi tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          language === 'hi'
            ? 'bg-sienna text-ivory shadow-sm'
            : 'text-ink/80 hover:text-sienna'
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
};
