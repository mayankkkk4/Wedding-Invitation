import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Navigation } from 'lucide-react';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { PhotoSlideshowBackground } from './PhotoSlideshowBackground';
import { FloralCorner, OrnamentalDivider } from './Ornaments';

interface LocationSectionProps {
  language: Language;
}

/**
 * Section 5: Wedding Location.
 * Displays venue name, complete address, wedding date/time, embedded Google
 * Map, and a working Get Directions button over the venue photo slideshow.
 */
export const LocationSection: React.FC<LocationSectionProps> = ({ language }) => {
  const { venue, date, text, photos } = weddingConfig;

  return (
    <section
      id="location"
      aria-label={language === 'hi' ? 'विवाह स्थल' : 'Wedding Location'}
      className="relative py-24 sm:py-32 px-4 overflow-hidden"
    >
      {/* Uploaded couple photograph slideshow background */}
      <PhotoSlideshowBackground
        images={photos.sections.locationSlides}
        intervalMs={photos.slideshowIntervalMs}
        initialIndex={0}
        overlay="light-cream"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl mx-auto"
      >
        <div className="text-center mb-10 sm:mb-12">
          <p className="font-display text-[11px] sm:text-xs tracking-[0.32em] uppercase text-rose">
            {text.location.eyebrow[language]}
          </p>
          <h2
            className={`mt-2.5 text-ink font-medium ${
              language === 'hi'
                ? 'font-hindi text-3xl sm:text-5xl'
                : 'font-serif text-4xl sm:text-5xl md:text-6xl'
            }`}
          >
            {text.location.heading[language]}
          </h2>
          <OrnamentalDivider className="w-44 sm:w-60 mt-5" color="#C5A477" />
        </div>

        {/* Venue Details + Embedded Google Map Card */}
        <div className="relative bg-ivory/95 border border-gold/55 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <FloralCorner
            position="top-left"
            className="hidden sm:block absolute top-0 left-0 w-20 h-20 z-10"
          />

          {/* Left: Venue Details */}
          <div className="lg:col-span-5 p-8 sm:p-10 md:p-12 flex flex-col justify-center text-center lg:text-left relative z-10">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-sindoor mb-3">
              <MapPin className="w-5 h-5" aria-hidden="true" />
              <span className="font-display text-[11px] tracking-[0.24em] uppercase text-gold-dark">
                {venue.city[language]}
              </span>
            </div>

            <h3
              className={`text-ink font-semibold leading-snug ${
                language === 'hi'
                  ? 'font-hindi text-2xl sm:text-3xl'
                  : 'font-serif text-3xl sm:text-4xl'
              }`}
            >
              {venue.name[language]}
            </h3>

            <div className="mt-6 space-y-5 border-t border-gold/30 pt-6">
              <div>
                <p className="font-display text-[10px] tracking-[0.22em] uppercase text-gold-dark mb-1">
                  {text.location.addressLabel[language]}
                </p>
                <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
                  {venue.address[language]}
                </p>
              </div>

              <div>
                <p className="font-display text-[10px] tracking-[0.22em] uppercase text-gold-dark mb-1 inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{text.location.dateTimeLabel[language]}</span>
                </p>
                <p className="text-sm sm:text-base text-ink/90 font-medium">
                  {date.full[language]}
                </p>
                {date.time[language] && (
                  <p className="text-sm text-muted">{date.time[language]}</p>
                )}
              </div>
            </div>

            <div className="mt-8">
              <a
                href={venue.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-heritage w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-sienna text-ivory border border-gold-light/60 font-display text-xs tracking-[0.18em] uppercase shadow-gold hover:bg-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                <Navigation className="w-4 h-4 text-gold-light" aria-hidden="true" />
                <span>{text.location.directionsButton[language]}</span>
              </a>
              <p className="mt-3 text-xs text-muted">{text.location.viewMapNote[language]}</p>
            </div>
          </div>

          {/* Right: Interactive Google Maps Embed */}
          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[360px] lg:min-h-full bg-parchment border-t lg:border-t-0 lg:border-l border-gold/35">
            <iframe
              title={`${venue.name.en} Google Map`}
              src={venue.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="w-full h-full min-h-[300px] sm:min-h-[360px] lg:min-h-[440px] border-0"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
