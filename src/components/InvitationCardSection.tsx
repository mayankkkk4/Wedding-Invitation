import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Loader2, Maximize2, X } from 'lucide-react';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { OrnamentalDivider } from './Ornaments';
import { downloadImageAsPdf } from '../utils/downloadPdf';

interface InvitationCardSectionProps {
  language: Language;
}

/**
 * Page 4: Wedding Invitation Card.
 * Displays Ganesh & Gayatri's ACTUAL original uploaded wedding invitation card
 * (`/images/invitation-card.jpg`) preserving its exact aspect ratio, colors,
 * typography, QR code, and details — framed cleanly with full-size zoom
 * preview and direct PDF download.
 */
export const InvitationCardSection: React.FC<InvitationCardSectionProps> = ({ language }) => {
  const { groom, bride, text, photos, invitationCardFile } = weddingConfig;
  const [isDownloading, setIsDownloading] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const cardImageSrc = invitationCardFile ?? '/images/invitation-card.jpg';

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen]);

  const handleDownloadPdf = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadError(null);
    try {
      const fileSlug = `${groom.firstName.en}-Weds-${bride.firstName.en}-Invitation-${language.toUpperCase()}.pdf`;
      await downloadImageAsPdf(cardImageSrc, fileSlug);
    } catch (err) {
      console.error('Failed to generate invitation PDF:', err);
      setDownloadError(
        language === 'hi'
          ? 'PDF डाउनलोड करने में समस्या आई। कृपया पुनः प्रयास करें।'
          : 'Could not generate the PDF. Please try again.'
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      id="invitation"
      aria-label={language === 'hi' ? 'विवाह निमंत्रण पत्र' : 'Wedding Invitation Card'}
      className="relative py-24 sm:py-32 px-4 overflow-hidden bg-ivory paper-grain"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="font-display text-[11px] sm:text-xs tracking-[0.32em] uppercase text-rose">
            {text.invitation.eyebrow[language]}
          </p>
          <h2
            className={`mt-2.5 text-ink font-medium ${
              language === 'hi'
                ? 'font-hindi text-3xl sm:text-5xl'
                : 'font-serif text-4xl sm:text-5xl md:text-6xl'
            }`}
          >
            {text.invitation.heading[language]}
          </h2>
          <OrnamentalDivider className="w-40 sm:w-52 mt-5" color="#C5A477" />
        </motion.div>

        {/* Editorial Composition: Couple Accent Portraits + Original Invitation Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Accent Photo (Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:col-span-3"
          >
            <div className="bg-cream p-2.5 border border-gold/40 shadow-soft -rotate-2">
              <div className="overflow-hidden aspect-[3/4] bg-parchment">
                <img
                  src={photos.sections.invitationLeft}
                  alt={bride.firstName[language]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          {/* Center: Original Uploaded Invitation Card (Unmodified, Original Aspect Ratio) */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <div className="w-full max-w-md sm:max-w-lg bg-cream p-3 sm:p-4 border border-gold/60 shadow-card">
              <div className="relative overflow-hidden border border-gold/30 bg-ivory">
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  aria-label={
                    language === 'hi'
                      ? 'निमंत्रण पत्र को बड़े आकार में देखें'
                      : 'View full size invitation card'
                  }
                  className="group block w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <img
                    src={cardImageSrc}
                    alt={text.coupleTitle[language]}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </button>
              </div>
            </div>

            {/* Subtle View Full Size Hint Button */}
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              className="mt-4 inline-flex items-center gap-2 text-xs font-display tracking-[0.18em] uppercase text-warmbrown hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full px-3 py-1"
            >
              <Maximize2 className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
              <span>
                {language === 'hi' ? 'पूरा निमंत्रण पत्र देखें' : 'View Full Size'}
              </span>
            </button>
          </motion.div>

          {/* Right Accent Photo (Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:col-span-3"
          >
            <div className="bg-cream p-2.5 border border-gold/40 shadow-soft rotate-2">
              <div className="overflow-hidden aspect-[3/4] bg-parchment">
                <img
                  src={photos.sections.invitationRight}
                  alt={text.coupleTitle[language]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile/Tablet Paired Accent Photos beneath card */}
        <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm mx-auto lg:hidden">
          <div className="bg-cream p-2 border border-gold/35 shadow-soft">
            <div className="overflow-hidden aspect-[3/4] bg-parchment">
              <img
                src={photos.sections.invitationLeft}
                alt={bride.firstName[language]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="bg-cream p-2 border border-gold/35 shadow-soft">
            <div className="overflow-hidden aspect-[3/4] bg-parchment">
              <img
                src={photos.sections.invitationRight}
                alt={text.coupleTitle[language]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Download Invitation PDF Button */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="btn-heritage inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:px-10 sm:py-4 rounded-full bg-warmbrown text-cream border border-gold-light/60 font-display text-xs sm:text-[13px] tracking-[0.18em] uppercase shadow-gold hover:bg-ink disabled:opacity-75 disabled:cursor-wait focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            {isDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin text-gold-light" aria-hidden="true" />
            ) : (
              <Download className="w-4 h-4 text-gold-light" aria-hidden="true" />
            )}
            <span>
              {isDownloading
                ? text.invitation.downloadingLabel[language]
                : text.invitation.downloadButton[language]}
            </span>
          </button>

          {downloadError && (
            <p role="alert" className="mt-3 text-xs sm:text-sm text-sindoor font-medium">
              {downloadError}
            </p>
          )}
        </div>
      </div>

      {/* Full-Size Zoomable Lightbox Modal */}
      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={language === 'hi' ? 'विवाह निमंत्रण पत्र' : 'Wedding Invitation Card'}
            className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label={language === 'hi' ? 'बंद करें' : 'Close full view'}
              className="fixed top-4 right-4 z-50 inline-flex items-center justify-center w-10 h-10 rounded-full bg-cream text-ink border border-gold/50 shadow-soft hover:bg-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.img
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              src={cardImageSrc}
              alt={text.coupleTitle[language]}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-auto max-w-full object-contain bg-cream p-1.5 border border-gold/60 shadow-card"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
