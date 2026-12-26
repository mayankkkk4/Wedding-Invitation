import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { FloralCorner, OrnamentalDivider } from './Ornaments';

interface ThankYouSectionProps {
  language: Language;
}

/**
 * Final Page: Thank You Section.
 * Photo-focused editorial closing composition showcasing Ganesh & Gayatri's
 * real uploaded portrait alongside warm closing text and floral borders.
 */
export const ThankYouSection: React.FC<ThankYouSectionProps> = ({ language }) => {
  const { date, text, photos } = weddingConfig;

  return (
    <section
      id="thank-you"
      aria-label={language === 'hi' ? 'धन्यवाद' : 'Thank You'}
      className="relative min-h-[88svh] flex items-center justify-center overflow-hidden bg-cream paper-grain px-4 py-24 sm:py-32"
    >
      {/* Subtle full-bleed background echo of the couple photo under a soft cream veil */}
      <img
        src={photos.sections.thankYouFeatured}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-top opacity-12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ivory/90 via-cream/85 to-ivory/94"
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl w-full mx-auto bg-ivory/96 border border-gold/50 shadow-card overflow-hidden grid grid-cols-1 md:grid-cols-12"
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

        {/* Left: Featured Closing Couple Portrait */}
        <div className="md:col-span-5 p-5 sm:p-7 flex items-center justify-center bg-cream/75">
          <div className="w-full max-w-xs bg-ivory p-2.5 border border-gold/45 shadow-soft">
            <div className="overflow-hidden aspect-[4/5] bg-parchment">
              <img
                src={photos.sections.thankYouFeatured}
                alt={text.coupleTitle[language]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Right: Closing Gratitude Typography */}
        <div className="md:col-span-7 px-7 py-10 sm:px-12 sm:py-14 flex flex-col items-center justify-center text-center relative">
          <p className="font-display text-[10px] sm:text-xs tracking-[0.32em] uppercase text-rose">
            {text.thankYou.eyebrow[language]}
          </p>

          <h2
            className={`mt-4 text-ink font-medium leading-tight ${
              language === 'hi'
                ? 'font-hindi text-3xl sm:text-4xl leading-snug'
                : 'font-serif text-3xl sm:text-5xl'
            }`}
          >
            {text.thankYou.heading[language]}
          </h2>

          <OrnamentalDivider className="w-40 sm:w-52 my-6" color="#C5A477" />

          <p className="max-w-md text-sm sm:text-base text-muted italic leading-relaxed">
            {text.thankYou.message[language]}
          </p>

          <p className="mt-7 font-display text-[10px] sm:text-xs tracking-[0.24em] uppercase text-rose">
            {text.thankYou.signature[language]}
          </p>

          <p
            className={`mt-2 text-warmbrown font-semibold ${
              language === 'hi'
                ? 'font-hindi text-3xl sm:text-4xl'
                : 'font-serif text-4xl sm:text-5xl'
            }`}
          >
            {text.coupleTitle[language]}
          </p>

          <p className="mt-3 font-display text-xs sm:text-sm tracking-[0.24em] uppercase text-gold-dark">
            {date.short[language]}
          </p>

          <p className="mt-7 pt-5 border-t border-gold/25 text-[11px] sm:text-xs text-muted tracking-wide w-full max-w-xs">
            {text.thankYou.footerNote[language]}
          </p>
        </div>
      </motion.div>

      <p className="absolute bottom-3 right-4 z-20 text-[10px] sm:text-[11px] tracking-wider text-black">
        Created by Mayank Patel
      </p>
    </section>
  );
};
