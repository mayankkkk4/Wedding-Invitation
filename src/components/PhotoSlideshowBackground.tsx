import React, { useEffect, useState } from 'react';

interface PhotoSlideshowBackgroundProps {
  /** Ordered array of image URLs (from `weddingConfig.photos`) */
  images: readonly string[];
  /** Slide transition interval in milliseconds */
  intervalMs?: number;
  /** Offset starting slide index so adjacent sections show different photos initially */
  initialIndex?: number;
  /** Overlay tone calibrated for text legibility while keeping photos vivid */
  overlay?: 'light-cream' | 'warm-veil' | 'deep-warm' | 'soft-ivory';
  /** Use fixed positioning (parallax-like) or absolute section-bound background */
  mode?: 'absolute' | 'fixed';
  className?: string;
}

const OVERLAY_STYLES: Record<NonNullable<PhotoSlideshowBackgroundProps['overlay']>, string> = {
  'light-cream':
    'bg-gradient-to-b from-[#FAF6EF]/82 via-[#FAF6EF]/68 to-[#FAF6EF]/84',
  'soft-ivory':
    'bg-gradient-to-b from-[#FAF6EF]/72 via-[#F3ECE0]/58 to-[#FAF6EF]/78',
  'warm-veil':
    'bg-gradient-to-b from-[#2E221B]/52 via-[#2E221B]/38 to-[#2E221B]/58',
  'deep-warm':
    'bg-gradient-to-b from-[#2A1E17]/64 via-[#2A1E17]/48 to-[#2A1E17]/68',
};

/**
 * Global Wedding Photo Background Slideshow System.
 * Renders full-bleed cover photographs with smooth crossfade transitions,
 * gentle Ken Burns movement, and calibrated readability overlays.
 * Never stretches or distorts images (`object-cover object-center`).
 */
export const PhotoSlideshowBackground: React.FC<PhotoSlideshowBackgroundProps> = ({
  images,
  intervalMs = 6500,
  initialIndex = 0,
  overlay = 'warm-veil',
  mode = 'absolute',
  className = '',
}) => {
  const safeImages = images.length > 0 ? images : ['/images/gg-smiling-close.jpg'];
  const [activeIndex, setActiveIndex] = useState(initialIndex % safeImages.length);
  const [brokenSet, setBrokenSet] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setActiveIndex(initialIndex % safeImages.length);
  }, [initialIndex, safeImages.length]);

  useEffect(() => {
    if (safeImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeImages.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [safeImages.length, intervalMs]);

  const positionClass = mode === 'fixed' ? 'fixed inset-0' : 'absolute inset-0';

  return (
    <div
      aria-hidden="true"
      className={`${positionClass} overflow-hidden pointer-events-none select-none z-0 bg-parchment ${className}`}
    >
      {safeImages.map((src, idx) => {
        const isActive = idx === activeIndex;
        const isBroken = brokenSet.has(src);
        if (isBroken) return null;

        return (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt=""
            loading={idx === 0 ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => {
              setBrokenSet((prev) => {
                const next = new Set(prev);
                next.add(src);
                return next;
              });
            }}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-[1800ms] ease-in-out ${
              isActive ? 'opacity-100 animate-ken-burns' : 'opacity-0'
            }`}
          />
        );
      })}

      {/* Subtle warm radial vignette for classic printed-album depth */}
      <div className={`absolute inset-0 ${OVERLAY_STYLES[overlay]}`} />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(46, 34, 27, 0.16) 100%)',
        }}
      />
    </div>
  );
};
