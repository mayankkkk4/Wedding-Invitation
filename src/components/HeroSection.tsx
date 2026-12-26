import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { FloralCorner, OrnamentalDivider } from './Ornaments';

interface HeroSectionProps {
  language: Language;
  isOpened: boolean;
}

/**
 * Page 2: Main Wedding Homepage.
 * Asymmetric luxury magazine-style editorial layout showcasing Ganesh &
 * Gayatri's real uploaded photographs alongside serif typography, wedding
 * invitation message, date, and scroll indicator.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ language, isOpened }) => {
  const { groom, bride, date, venue, text, photos } = weddingConfig;

  const handleScrollDown = () => {
    const nextEl = document.getElementById('countdown');
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-label={language === 'hi' ? 'मुख्य पृष्ठ' : 'Wedding Hero'}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-ivory paper-grain px-4 sm:px-6 lg:px-10 pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle corner floral accents */}
      <FloralCorner
        position="top-left"
        className="absolute top-3 left-3 sm:top-5 sm:left-5 w-16 h-16 sm:w-24 sm:h-24 z-10 opacity-75"
        color="#C5A477"
      />
      <FloralCorner
        position="bottom-right"
        className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-16 h-16 sm:w-24 sm:h-24 z-10 opacity-75"
        color="#C5A477"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Typography & Wedding Details */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-center lg:text-left order-1"
        >
          <p className="font-hindi text-sindoor text-sm sm:text-base tracking-wide mb-2">
            {text.ganeshInvocation[language]}
          </p>

          <p className="font-display text-[10px] sm:text-xs tracking-[0.34em] uppercase text-rose mb-4">
            {text.hero.eyebrow[language]}
          </p>

          <p className="max-w-md mx-auto lg:mx-0 text-sm sm:text-base text-muted italic leading-relaxed">
            {text.hero.tagline[language]}
          </p>

          <OrnamentalDivider
            className="w-44 sm:w-56 my-6 lg:mx-0"
            color="#C5A477"
          />

          <h2
            className={`text-ink font-medium tracking-wide leading-[1.04] ${
              language === 'hi'
                ? 'font-hindi text-5xl sm:text-6xl lg:text-7xl leading-snug'
                : 'font-serif text-5xl sm:text-7xl xl:text-[84px]'
            }`}
          >
            <span className="block">{groom.firstName[language]}</span>
            <span className="block font-serif italic text-3xl sm:text-4xl text-blush my-1 sm:my-1.5">
              &amp;
            </span>
            <span className="block">{bride.firstName[language]}</span>
          </h2>

          <div className="mt-7 pt-6 border-t border-gold/35 space-y-1.5 max-w-md mx-auto lg:mx-0">
            <p className="font-display text-sm sm:text-base tracking-[0.2em] uppercase text-warmbrown font-semibold">
              {date.full[language]}
            </p>
            <p className="text-sm sm:text-base text-ink/80">
              {date.time[language] ? (
                <>
                  {date.time[language]}
                  <span className="mx-2 text-gold">•</span>
                </>
              ) : null}
              {venue.name[language]}
            </p>
          </div>
        </motion.div>

        {/* Right: Asymmetric Magazine Photo Composition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 order-2 relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-[440px]">
            {/* Main vertical portrait */}
            <div className="bg-cream p-3 sm:p-4 border border-gold/40 shadow-card">
              <div className="overflow-hidden aspect-[3/4] bg-parchment">
                <img
                  src={photos.sections.heroPrimary}
                  alt={text.coupleTitle[language]}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Smaller offset overlapping portrait accent (desktop & tablet) */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 16 }}
              animate={
                isOpened
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: -20, y: 16 }
              }
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block absolute -bottom-7 -left-10 lg:-left-14 w-36 md:w-44 bg-cream p-2 border border-gold/45 shadow-card"
            >
              <div className="overflow-hidden aspect-[4/5] bg-parchment">
                <img
                  src={photos.sections.heroAccent}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Smooth Scroll Indicator */}
      <motion.button
        type="button"
        onClick={handleScrollDown}
        initial={{ opacity: 0 }}
        animate={isOpened ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        aria-label={text.hero.scrollLabel[language]}
        className="mt-14 sm:mt-16 z-20 flex flex-col items-center gap-2 text-warmbrown/80 hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full px-4 py-1"
      >
        <span className="font-display text-[10px] tracking-[0.26em] uppercase">
          {text.hero.scrollLabel[language]}
        </span>
        <span className="w-px h-6 bg-gold animate-scroll-line" />
        <ChevronDown className="w-4 h-4 text-gold-dark -mt-1.5" />
      </motion.button>
    </section>
  );
};
