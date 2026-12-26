import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig, type Language } from '../config/weddingConfig';

interface OurMomentsSectionProps {
  language: Language;
}

/**
 * Translucent blush-peach tulip botanical illustration inspired by the
 * editorial magazine reference spreads.
 */
const BlushTulipsIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 340"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <defs>
      <radialGradient id="petalBlushA" cx="50%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#F4DED4" stopOpacity="0.9" />
        <stop offset="65%" stopColor="#DFB4A3" stopOpacity="0.62" />
        <stop offset="100%" stopColor="#C49380" stopOpacity="0.4" />
      </radialGradient>
      <radialGradient id="petalBlushB" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#F9ECE5" stopOpacity="0.88" />
        <stop offset="60%" stopColor="#E5C0AE" stopOpacity="0.58" />
        <stop offset="100%" stopColor="#C99C87" stopOpacity="0.34" />
      </radialGradient>
    </defs>

    <path d="M130 140C128 210 118 280 104 338" stroke="#D8CCB8" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
    <path d="M76 205C82 252 92 296 98 338" stroke="#DCD2C0" strokeWidth="4.2" strokeLinecap="round" opacity="0.6" />
    <path d="M196 226C174 268 148 302 126 338" stroke="#D8CCB8" strokeWidth="4.5" strokeLinecap="round" opacity="0.6" />

    <g transform="translate(132 98) rotate(-14)">
      <path d="M0 44C-28 32 -42 -4 -34 -34C-14 -16 0 -20 0 44Z" fill="url(#petalBlushA)" />
      <path d="M0 44C28 32 46 -2 38 -36C16 -18 2 -16 0 44Z" fill="url(#petalBlushA)" />
      <path d="M-12 42C-36 16 -24 -26 0 -46C24 -26 36 16 12 42Z" fill="url(#petalBlushB)" />
    </g>
    <g transform="translate(74 176) rotate(-26)">
      <path d="M0 40C-26 28 -38 -6 -30 -32C-12 -14 0 -18 0 40Z" fill="url(#petalBlushA)" />
      <path d="M0 40C26 28 38 -4 30 -30C12 -12 0 -16 0 40Z" fill="url(#petalBlushA)" />
      <path d="M-10 38C-32 14 -20 -24 0 -42C20 -24 32 14 10 38Z" fill="url(#petalBlushB)" />
    </g>
    <g transform="translate(192 204) rotate(22)">
      <path d="M0 40C-24 28 -36 -4 -28 -32C-12 -14 0 -18 0 40Z" fill="url(#petalBlushA)" />
      <path d="M0 40C26 28 40 -4 32 -32C14 -14 0 -18 0 40Z" fill="url(#petalBlushA)" />
      <path d="M-10 38C-30 14 -18 -24 0 -42C18 -24 30 14 10 38Z" fill="url(#petalBlushB)" />
    </g>
  </svg>
);

const SoftFoliageAccent: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path d="M220 220C170 165 110 110 42 48" stroke="#CBB6A4" strokeWidth="1.4" opacity="0.55" />
    <path d="M168 168C148 122 156 76 184 36C198 84 192 132 168 168Z" fill="#D8C2B0" fillOpacity="0.3" />
    <path d="M132 132C86 144 48 134 18 108C58 96 102 104 132 132Z" fill="#D8C2B0" fillOpacity="0.28" />
    <path d="M196 196C152 214 110 212 72 192C112 174 156 176 196 196Z" fill="#D8C2B0" fillOpacity="0.28" />
    <path d="M108 108C92 72 94 36 112 12C128 42 126 78 108 108Z" fill="#D8C2B0" fillOpacity="0.26" />
  </svg>
);

/**
 * Page 6: "Our Beautiful Moments"
 * Luxury editorial magazine-style wedding collage displaying exclusively
 * Ganesh & Gayatri's real uploaded photographs from `weddingConfig.photos`.
 */
export const OurMomentsSection: React.FC<OurMomentsSectionProps> = ({ language }) => {
  const { text, photos } = weddingConfig;
  const copy = text.moments;
  const img = photos.sections.moments;

  return (
    <section
      id="moments"
      aria-label={copy.eyebrow[language]}
      className="relative w-full overflow-hidden bg-ivory paper-grain py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-10"
    >
      <BlushTulipsIllustration className="absolute -bottom-8 -left-10 w-48 sm:w-64 lg:w-72 opacity-65 z-0" />
      <SoftFoliageAccent className="absolute top-12 -right-10 w-48 sm:w-64 lg:w-72 opacity-70 z-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="bg-cream p-2.5 sm:p-3.5 shadow-card border border-gold/35">
              <div className="overflow-hidden bg-parchment aspect-[4/5]">
                <img
                  src={img.featured}
                  alt={copy.captions.featured[language]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.025]"
                />
              </div>
              <figcaption className="pt-3 pb-0.5 text-right font-display text-[10px] tracking-[0.22em] uppercase text-rose">
                {copy.captions.featured[language]}
              </figcaption>
            </div>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 order-1 lg:order-2 text-center lg:text-left px-2 sm:px-4"
          >
            <p className="font-display text-[11px] sm:text-xs tracking-[0.34em] uppercase text-rose mb-5">
              {copy.eyebrow[language]}
            </p>

            <h2
              className={`font-normal text-blush leading-[0.94] tracking-[-0.01em] select-none ${
                language === 'hi'
                  ? 'font-hindi text-5xl sm:text-6xl lg:text-7xl leading-tight'
                  : 'font-serif text-6xl sm:text-7xl xl:text-[88px]'
              }`}
            >
              <span className="block">{copy.displayLine1[language]}</span>
              <span className="block mt-1 sm:mt-2">{copy.displayLine2[language]}</span>
            </h2>

            <p
              className={`mt-6 text-warmbrown italic ${
                language === 'hi'
                  ? 'font-hindi text-2xl sm:text-3xl not-italic'
                  : 'font-serif text-2xl sm:text-3xl'
              }`}
            >
              {copy.subheading[language]}
            </p>

            <div className="my-6 h-px w-24 bg-blush mx-auto lg:mx-0" />

            <p className="max-w-lg mx-auto lg:mx-0 text-sm sm:text-base text-ink/80 leading-[1.85]">
              {copy.paragraph[language]}
            </p>
          </motion.div>
        </div>

        {/* First Asymmetric Row (3 staggered frames) */}
        <div className="mt-14 sm:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.06 }}
            className="lg:col-span-4 lg:mt-10"
          >
            <div className="bg-cream p-2.5 sm:p-3 shadow-soft border border-gold/30">
              <div className="overflow-hidden bg-parchment aspect-[4/5]">
                <img
                  src={img.collageOne}
                  alt={copy.captions.one[language]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="pt-2.5 pb-0.5 text-center font-display text-[10px] tracking-[0.2em] uppercase text-rose">
                {copy.captions.one[language]}
              </figcaption>
            </div>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, delay: 0.14 }}
            className="lg:col-span-4 lg:-mt-4"
          >
            <div className="bg-cream p-2.5 sm:p-3.5 shadow-card border border-gold/35">
              <div className="overflow-hidden bg-parchment aspect-[3/4]">
                <img
                  src={img.collageTwo}
                  alt={copy.captions.two[language]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="pt-3 pb-0.5 text-center font-display text-[10px] tracking-[0.2em] uppercase text-rose">
                {copy.captions.two[language]}
              </figcaption>
            </div>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="sm:col-span-2 sm:max-w-sm sm:mx-auto lg:max-w-none lg:mx-0 lg:col-span-4 lg:mt-14"
          >
            <div className="bg-cream p-2.5 sm:p-3 shadow-soft border border-gold/30">
              <div className="overflow-hidden bg-parchment aspect-[4/5]">
                <img
                  src={img.collageThree}
                  alt={copy.captions.three[language]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="pt-2.5 pb-0.5 text-center font-display text-[10px] tracking-[0.2em] uppercase text-rose">
                {copy.captions.three[language]}
              </figcaption>
            </div>
          </motion.figure>
        </div>

        {/* Second Asymmetric Duo (Balanced magazine closure) */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto items-center">
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.08 }}
          >
            <div className="bg-cream p-2.5 sm:p-3 shadow-soft border border-gold/30">
              <div className="overflow-hidden bg-parchment aspect-[4/5]">
                <img
                  src={img.collageFour}
                  alt={copy.captions.four[language]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="pt-2.5 pb-0.5 text-center font-display text-[10px] tracking-[0.2em] uppercase text-rose">
                {copy.captions.four[language]}
              </figcaption>
            </div>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, delay: 0.16 }}
            className="sm:mt-10"
          >
            <div className="bg-cream p-2.5 sm:p-3 shadow-card border border-gold/35">
              <div className="overflow-hidden bg-parchment aspect-[4/5]">
                <img
                  src={img.collageFive}
                  alt={copy.captions.five[language]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="pt-2.5 pb-0.5 text-center font-display text-[10px] tracking-[0.2em] uppercase text-rose">
                {copy.captions.five[language]}
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};
