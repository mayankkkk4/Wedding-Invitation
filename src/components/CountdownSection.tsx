import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { PhotoSlideshowBackground } from './PhotoSlideshowBackground';
import { FloralCorner, OrnamentalDivider } from './Ornaments';

interface CountdownSectionProps {
  language: Language;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPassed: boolean;
}

function calculateTimeRemaining(targetTimestamp: number): TimeRemaining {
  const now = Date.now();
  const difference = targetTimestamp - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  return { days, hours, minutes, seconds, isPassed: false };
}

/**
 * Page 3: Wedding Countdown.
 * Uses Ganesh & Gayatri's real uploaded wedding photographs as a full-bleed
 * background slideshow with a soft ivory overlay and places the live timer
 * inside a refined cream panel for effortless readability.
 */
export const CountdownSection: React.FC<CountdownSectionProps> = ({ language }) => {
  const { weddingDateISO, date, text, photos } = weddingConfig;

  const targetTimestamp = useMemo(() => new Date(weddingDateISO).getTime(), [weddingDateISO]);
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(targetTimestamp)
  );

  useEffect(() => {
    setTimeLeft(calculateTimeRemaining(targetTimestamp));
    const intervalId = window.setInterval(() => {
      setTimeLeft(calculateTimeRemaining(targetTimestamp));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetTimestamp]);

  const formatNumber = (value: number): string => String(value).padStart(2, '0');

  const units = [
    { key: 'days', value: formatNumber(timeLeft.days), label: text.countdown.units.days[language] },
    { key: 'hours', value: formatNumber(timeLeft.hours), label: text.countdown.units.hours[language] },
    {
      key: 'minutes',
      value: formatNumber(timeLeft.minutes),
      label: text.countdown.units.minutes[language],
    },
    {
      key: 'seconds',
      value: formatNumber(timeLeft.seconds),
      label: text.countdown.units.seconds[language],
    },
  ];

  return (
    <section
      id="countdown"
      aria-label={language === 'hi' ? 'विवाह उलटी गिनती' : 'Wedding Countdown'}
      className="relative py-24 sm:py-32 px-4 overflow-hidden flex items-center justify-center min-h-[82svh]"
    >
      {/* Uploaded couple photograph slideshow with subtle ivory overlay */}
      <PhotoSlideshowBackground
        images={photos.sections.countdownSlides}
        intervalMs={photos.slideshowIntervalMs}
        initialIndex={0}
        overlay="light-cream"
      />

      {/* Refined cream countdown panel */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-4xl mx-auto text-center bg-cream/92 border border-gold/50 shadow-card px-6 py-12 sm:px-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-gold/28"
        />
        <FloralCorner
          position="top-left"
          className="hidden sm:block absolute top-0 left-0 w-20 h-20 opacity-80"
          color="#C5A477"
        />
        <FloralCorner
          position="bottom-right"
          className="hidden sm:block absolute bottom-0 right-0 w-20 h-20 opacity-80"
          color="#C5A477"
        />

        <div className="relative z-10">
          <p className="font-display text-[11px] sm:text-xs tracking-[0.32em] uppercase text-rose">
            {text.countdown.eyebrow[language]}
          </p>

          <h2
            className={`mt-3 text-ink font-medium tracking-wide ${
              language === 'hi'
                ? 'font-hindi text-3xl sm:text-5xl leading-snug'
                : 'font-serif text-4xl sm:text-5xl md:text-6xl'
            }`}
          >
            {text.countdown.heading[language]}
          </h2>

          <OrnamentalDivider className="w-44 sm:w-56 my-6" color="#C5A477" />

          {!timeLeft.isPassed ? (
            <>
              <p className="max-w-xl mx-auto text-sm sm:text-base text-muted leading-relaxed mb-10">
                {text.countdown.subtext[language]}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 max-w-2xl mx-auto">
                {units.map((unit, idx) => (
                  <motion.div
                    key={unit.key}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.08, duration: 0.7 }}
                    className="relative bg-ivory border border-gold/45 px-4 py-6 sm:py-7 shadow-soft"
                  >
                    <span
                      className="block font-serif text-4xl sm:text-5xl font-semibold text-warmbrown tabular-nums leading-none"
                      aria-live={unit.key === 'seconds' ? 'off' : 'polite'}
                    >
                      {unit.value}
                    </span>
                    <span className="mt-2.5 block font-display text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-rose">
                      {unit.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="mt-9 inline-flex flex-wrap items-center justify-center gap-2 font-display text-xs sm:text-sm tracking-[0.2em] uppercase text-warmbrown">
                <span aria-hidden="true" className="text-gold">✦</span>
                <span>{date.full[language]}</span>
                {date.time[language] ? (
                  <>
                    <span aria-hidden="true" className="text-gold">•</span>
                    <span>{date.time[language]}</span>
                  </>
                ) : (
                  <>
                    <span aria-hidden="true" className="text-gold">•</span>
                    <span>IST</span>
                  </>
                )}
                <span aria-hidden="true" className="text-gold">✦</span>
              </p>
            </>
          ) : (
            <div className="max-w-xl mx-auto bg-ivory border border-gold/45 px-8 py-9 shadow-soft">
              <h3
                className={`text-sindoor font-medium mb-3 ${
                  language === 'hi' ? 'font-hindi text-3xl sm:text-4xl' : 'font-serif text-4xl sm:text-5xl'
                }`}
              >
                {text.countdown.passedTitle[language]}
              </h3>
              <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
                {text.countdown.passedMessage[language]}
              </p>
              <p className="mt-4 font-display text-xs tracking-[0.24em] uppercase text-gold-dark">
                {date.full[language]}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
};
