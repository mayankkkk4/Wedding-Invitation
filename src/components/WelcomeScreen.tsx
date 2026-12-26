import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { FloralCorner, GaneshEmblem, OrnamentalDivider } from './Ornaments';
import { LanguageSwitcher } from './LanguageSwitcher';

interface WelcomeScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpen: () => void;
}

/**
 * Page 1: Welcome / Opening Screen.
 * Luxurious full-screen editorial wedding welcome featuring Ganesh & Gayatri's
 * real portrait, subtle cream overlay framing, serif typography, and an
 * animated Open Invitation button.
 */
export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  language,
  onLanguageChange,
  onOpen,
}) => {
  const { date, text, photos } = weddingConfig;

  return (
    <motion.div
      key="welcome-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-ivory paper-grain px-4 py-14 sm:py-10"
    >
      {/* Subtle full-bleed blurred editorial background photo with soft ivory veil */}
      <img
        src={photos.sections.welcomeFeatured}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 w-full h-full object-cover object-top scale-105 opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-ivory/88 via-cream/78 to-ivory/92"
      />

      {/* Language Switcher */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-30">
        <LanguageSwitcher language={language} onChange={onLanguageChange} />
      </div>

      {/* Editorial Two-Column Framed Composition */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-4xl mx-auto bg-cream/95 border border-gold/45 shadow-card overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        <FloralCorner
          position="top-left"
          className="hidden sm:block absolute top-0 left-0 w-20 h-20 z-20 opacity-85"
          color="#C5A477"
        />
        <FloralCorner
          position="bottom-right"
          className="hidden sm:block absolute bottom-0 right-0 w-20 h-20 z-20 opacity-85"
          color="#C5A477"
        />

        {/* Left: Featured Uploaded Couple Portrait */}
        <div className="md:col-span-6 p-4 sm:p-6 md:p-7 flex items-center justify-center bg-ivory/70">
          <div className="relative w-full max-w-xs md:max-w-none bg-cream p-2.5 sm:p-3 border border-gold/40 shadow-soft">
            <div className="overflow-hidden aspect-[4/5] bg-parchment">
              <img
                src={photos.sections.welcomeFeatured}
                alt={text.coupleTitle[language]}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Right: Invitation Cover Typography */}
        <div className="md:col-span-6 px-6 py-8 sm:px-10 sm:py-12 flex flex-col items-center justify-center text-center relative">
          <GaneshEmblem className="w-11 h-11 sm:w-12 sm:h-12 mb-2" color="#9B5A52" />

          <p className="font-hindi text-sindoor text-sm sm:text-base tracking-wide font-medium">
            {text.ganeshInvocation[language]}
          </p>

          <p className="mt-3 font-display text-[10px] tracking-[0.32em] uppercase text-rose">
            {text.welcome.eyebrow[language]}
          </p>

          <OrnamentalDivider className="w-36 sm:w-44 my-4" color="#C5A477" />

          <h1
            className={`text-ink font-medium tracking-wide leading-tight ${
              language === 'hi'
                ? 'font-hindi text-3xl sm:text-4xl leading-snug'
                : 'font-serif text-4xl sm:text-5xl'
            }`}
          >
            {text.coupleTitle[language]}
          </h1>

          <p className="mt-3 max-w-xs text-xs sm:text-sm text-muted italic leading-relaxed">
            {text.welcome.subtitle[language]}
          </p>

          <p className="mt-5 font-display text-xs tracking-[0.22em] uppercase text-warmbrown font-medium">
            {date.full[language]}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mt-7"
          >
            <button
              type="button"
              onClick={onOpen}
              className="btn-heritage inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-warmbrown text-cream border border-gold-light/60 font-display text-xs tracking-[0.2em] uppercase shadow-gold hover:bg-ink hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <span>{text.welcome.openButton[language]}</span>
              <span aria-hidden="true" className="text-gold-light text-sm leading-none">
                ✦
              </span>
            </button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};
