import React from 'react';

interface CornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  color?: string;
}

/**
 * Delicate traditional botanical & gold filigree corner ornament.
 * Drawn as crisp SVG so it scales cleanly on mobile, desktop, and PDF exports.
 */
export const FloralCorner: React.FC<CornerProps> = ({
  position,
  className = 'w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36',
  color = '#B38B45',
}) => {
  const rotation = {
    'top-left': '',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'scale-[-1]',
  }[position];

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotation} ${className}`}
    >
      {/* Fine corner framing lines */}
      <path d="M10 170V16C10 12.686 12.686 10 16 10H170" stroke={color} strokeWidth="1.2" opacity="0.7" />
      <path d="M19 156V25C19 21.686 21.686 19 25 19H156" stroke={color} strokeWidth="0.75" opacity="0.45" />

      {/* Decorative scrollwork vines */}
      <path
        d="M22 108C24 84 36 62 56 44C74 28 96 22 118 22"
        stroke={color}
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M24 72C34 52 52 34 74 24"
        stroke="#7F8A73"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Sage botanical leaves */}
      <path
        d="M46 56C40 46 39 36 45 29C51 35 53 45 46 56Z"
        fill="#7F8A73"
        fillOpacity="0.28"
        stroke="#7F8A73"
        strokeWidth="0.8"
      />
      <path
        d="M66 40C68 29 74 22 83 20C82 30 76 37 66 40Z"
        fill="#7F8A73"
        fillOpacity="0.26"
        stroke="#7F8A73"
        strokeWidth="0.8"
      />
      <path
        d="M36 74C25 71 19 64 17 55C27 57 34 64 36 74Z"
        fill="#7F8A73"
        fillOpacity="0.26"
        stroke="#7F8A73"
        strokeWidth="0.8"
      />
      <path
        d="M96 27C102 18 112 15 121 17C115 26 105 29 96 27Z"
        fill="#7F8A73"
        fillOpacity="0.22"
        stroke="#7F8A73"
        strokeWidth="0.75"
      />
      <path
        d="M28 96C19 102 16 112 18 121C27 115 30 105 28 96Z"
        fill="#7F8A73"
        fillOpacity="0.22"
        stroke="#7F8A73"
        strokeWidth="0.75"
      />

      {/* Stylized Indian lotus / blush rose blossom at corner apex */}
      <g transform="translate(36 36)">
        <ellipse cx="0" cy="-14" rx="5.5" ry="11" fill="#E6CFC8" fillOpacity="0.72" stroke={color} strokeWidth="0.7" />
        <ellipse cx="-11" cy="-6" rx="5.5" ry="10.5" transform="rotate(-48 -11 -6)" fill="#E6CFC8" fillOpacity="0.6" stroke={color} strokeWidth="0.7" />
        <ellipse cx="11" cy="-6" rx="5.5" ry="10.5" transform="rotate(48 11 -6)" fill="#E6CFC8" fillOpacity="0.6" stroke={color} strokeWidth="0.7" />
        <ellipse cx="-7" cy="9" rx="5" ry="9.5" transform="rotate(-128 -7 9)" fill="#FAF6EF" fillOpacity="0.85" stroke={color} strokeWidth="0.7" />
        <ellipse cx="7" cy="9" rx="5" ry="9.5" transform="rotate(128 7 9)" fill="#FAF6EF" fillOpacity="0.85" stroke={color} strokeWidth="0.7" />
        <circle cx="0" cy="0" r="4.2" fill={color} fillOpacity="0.8" />
        <circle cx="0" cy="0" r="1.8" fill="#FAF6EF" />
      </g>

      {/* Small secondary buds */}
      <g transform="translate(86 24) rotate(20)">
        <ellipse cx="0" cy="0" rx="4.5" ry="7" fill="#E6CFC8" fillOpacity="0.65" stroke={color} strokeWidth="0.65" />
        <circle cx="0" cy="-2" r="1.6" fill={color} />
      </g>
      <g transform="translate(24 86) rotate(-70)">
        <ellipse cx="0" cy="0" rx="4.5" ry="7" fill="#E6CFC8" fillOpacity="0.65" stroke={color} strokeWidth="0.65" />
        <circle cx="0" cy="-2" r="1.6" fill={color} />
      </g>

      {/* Delicate pearl dots */}
      <circle cx="132" cy="19" r="1.8" fill={color} opacity="0.65" />
      <circle cx="144" cy="19" r="1.2" fill={color} opacity="0.45" />
      <circle cx="19" cy="132" r="1.8" fill={color} opacity="0.65" />
      <circle cx="19" cy="144" r="1.2" fill={color} opacity="0.45" />
    </svg>
  );
};

interface DividerProps {
  className?: string;
  color?: string;
}

/**
 * Refined traditional Indian ornamental lotus-and-diamond horizontal divider.
 */
export const OrnamentalDivider: React.FC<DividerProps> = ({
  className = 'w-52 sm:w-64',
  color = '#B38B45',
}) => (
  <svg
    viewBox="0 0 280 28"
    fill="none"
    aria-hidden="true"
    className={`mx-auto pointer-events-none select-none ${className}`}
  >
    <path d="M8 14H106" stroke={color} strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
    <path d="M174 14H272" stroke={color} strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
    <circle cx="113" cy="14" r="1.8" fill={color} opacity="0.7" />
    <circle cx="167" cy="14" r="1.8" fill={color} opacity="0.7" />
    {/* Tapered side curls */}
    <path d="M122 14C126 9 131 9 134 14C131 19 126 19 122 14Z" stroke={color} strokeWidth="0.85" fill={color} fillOpacity="0.16" />
    <path d="M158 14C154 9 149 9 146 14C149 19 154 19 158 14Z" stroke={color} strokeWidth="0.85" fill={color} fillOpacity="0.16" />
    {/* Center auspicious lotus diamond */}
    <path
      d="M140 3L146.5 14L140 25L133.5 14L140 3Z"
      stroke={color}
      strokeWidth="1"
      fill="#FAF6EF"
    />
    <path d="M140 8L143.5 14L140 20L136.5 14L140 8Z" fill={color} fillOpacity="0.78" />
    <circle cx="140" cy="14" r="1.4" fill="#FAF6EF" />
  </svg>
);

/**
 * Minimal auspicious Ganesha sacred symbol emblem in fine line-art gold/sindoor.
 */
export const GaneshEmblem: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-12 h-12',
  color = '#8E3B32',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={`mx-auto select-none ${className}`}
  >
    {/* Subtle halo ring */}
    <circle cx="40" cy="40" r="35" stroke="#B38B45" strokeWidth="0.7" strokeDasharray="2 3" opacity="0.55" />
    {/* Crown / Tilak arc */}
    <path d="M31 20C34 13 46 13 49 20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M34 15.5L40 9L46 15.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="40" cy="21" r="1.5" fill={color} />
    {/* Tilak vertical marks */}
    <path d="M40 24.5V29" stroke="#B38B45" strokeWidth="1.3" strokeLinecap="round" />
    {/* Graceful ears */}
    <path
      d="M27 32C20 29 14 35 16 44C18 50 24 52 29 48"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M53 32C60 29 66 35 64 44C62 50 56 52 51 48"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Iconic curved trunk */}
    <path
      d="M29 30C33 25 47 25 51 30C53 36 48 41 44 43C39 46 37 52 40 58C42 62 49 62 51 57C52 54 50 52 48 53"
      stroke={color}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle blessing dots */}
    <circle cx="33" cy="66" r="1.2" fill="#B38B45" opacity="0.7" />
    <circle cx="40" cy="68" r="1.6" fill={color} opacity="0.7" />
    <circle cx="47" cy="66" r="1.2" fill="#B38B45" opacity="0.7" />
  </svg>
);

/**
 * Faint traditional geometric mandala watermark for ivory stationery surfaces.
 */
export const MandalaWatermark: React.FC<{ className?: string }> = ({
  className = 'w-80 h-80',
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <circle cx="120" cy="120" r="108" stroke="#B38B45" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.35" />
    <circle cx="120" cy="120" r="90" stroke="#B38B45" strokeWidth="0.75" opacity="0.28" />
    <circle cx="120" cy="120" r="64" stroke="#B38B45" strokeWidth="0.65" opacity="0.26" />
    <circle cx="120" cy="120" r="36" stroke="#B38B45" strokeWidth="0.7" opacity="0.3" />
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 30} 120 120)`}>
        <path
          d="M120 30C129 48 129 66 120 84C111 66 111 48 120 30Z"
          stroke="#B38B45"
          strokeWidth="0.7"
          opacity="0.22"
        />
        <path
          d="M120 84C125 94 125 104 120 112C115 104 115 94 120 84Z"
          stroke="#B38B45"
          strokeWidth="0.65"
          opacity="0.2"
        />
        <circle cx="120" cy="19" r="2" fill="#B38B45" opacity="0.24" />
      </g>
    ))}
  </svg>
);
