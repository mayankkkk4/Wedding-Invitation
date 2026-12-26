/**
 * CENTRALIZED WEDDING CONFIGURATION
 * ---------------------------------
 * Update all wedding details, date, time, venue, Google Maps URL, timezone,
 * bilingual copy (English & Hindi ONLY), and approved uploaded photographs
 * of Ganesh & Gayatri in this single file.
 *
 * STRICT PHOTO POLICY:
 *   Every image path below references ONLY the real individual wedding
 *   photographs extracted from the couple's uploaded spreads inside
 *   `public/images/gg-*.jpg`. No stock, AI, or external photos are used.
 */

export type Language = 'en' | 'hi';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface CeremonyEvent {
  title: LocalizedText;
  time: LocalizedText;
  note?: LocalizedText;
}

const WEDDING_DATE = '2026-12-31';
// Exact ceremony time printed on the couple's wedding invitation card (11:08 AM IST).
// Use 24-hour HH:mm format in Asia/Kolkata (leave '' to default to midnight).
const WEDDING_TIME = '11:08';
const TIMEZONE = 'Asia/Kolkata';

const resolvedTargetTime = WEDDING_TIME.trim() ? `${WEDDING_TIME.trim()}:00` : '00:00:00';
const weddingDateISO = `${WEDDING_DATE}T${resolvedTargetTime}+05:30`;

export const weddingConfig = {
  // ── Core Configurable Fields ───────────────────────────────────────────────
  groomName: 'Ganesh',
  brideName: 'Gayatri',
  weddingDate: WEDDING_DATE,
  weddingTime: WEDDING_TIME, // Leave '' until confirmed
  venueName: 'Kala Kendra Bhavan',
  venueMapsUrl: 'https://share.google/La1QCEaXqmMU91Qck',
  timezone: TIMEZONE,

  // Computed ISO timestamp in Asia/Kolkata (+05:30) used by the live countdown
  weddingDateISO,

  // Couple's actual original uploaded invitation card
  invitationCardFile: '/images/invitation-card.jpg' as string | null,

  // ── Couple Details ─────────────────────────────────────────────────────────
  groom: {
    firstName: { en: 'Ganesh', hi: 'गणेश' },
    fullName: { en: 'Ganesh', hi: 'गणेश' },
    parentsRelation: { en: 'Son of', hi: 'सुपुत्र' },
    parents: {
      en: 'Mr. Dilip M. Sonar & Mrs. Shobha D. Sonar',
      hi: 'श्री दिलीप एम. सोनार एवं श्रीमती शोभा डी. सोनार',
    },
    grandparents: {
      en: 'Sonar Family',
      hi: 'सोनार परिवार',
    },
  },

  bride: {
    firstName: { en: 'Gayatri', hi: 'गायत्री' },
    fullName: { en: 'Gayatri', hi: 'गायत्री' },
    parentsRelation: { en: 'Daughter of', hi: 'सुपुत्री' },
    parents: {
      en: 'Ravindra Subhash Sonar (Surat)',
      hi: 'रविंद्र सुभाष सोनार (सूरत)',
    },
    grandparents: {
      en: 'With the blessings of elders & loving family',
      hi: 'बड़ों एवं परिवारजनों के स्नेहाशीर्वाद सहित',
    },
  },

  // ── Display Date & Time (31st December 2026) ───────────────────────────────
  date: {
    full: { en: 'Thursday, 31st December 2026', hi: 'गुरुवार, 31 दिसंबर 2026' },
    short: { en: '31 • 12 • 2026', hi: '31 • 12 • 2026' },
    dayMonth: { en: '31 December 2026', hi: '31 दिसंबर 2026' },
    time: WEDDING_TIME.trim()
      ? { en: '11:08 AM IST', hi: 'प्रातः 11:08 बजे (IST)' }
      : { en: '', hi: '' },
    muhurat: { en: '11:08 AM', hi: 'प्रातः 11:08 बजे' },
  },

  // ── Venue & Google Maps (Kala Kendra Bhavan) ───────────────────────────────
  venue: {
    name: {
      en: 'Kala Kendra Bhavan',
      hi: 'कला केंद्र भवन',
    },
    address: {
      en: 'Government Shopping Center, Opp. Bal Udhya, Silvassa.',
      hi: 'गवर्नमेंट शॉपिंग सेंटर, बाल उद्यान के सामने, सिलवासा।',
    },
    city: {
      en: 'Silvassa',
      hi: 'सिलवासा',
    },
    googleMapsDirectionsUrl: 'https://share.google/La1QCEaXqmMU91Qck',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Kala+Kendra+Bhavan+Silvassa&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  // Optional ceremony schedule (leave empty to avoid inventing times)
  ceremonies: [] as CeremonyEvent[],

  // ── CENTRALIZED APPROVED UPLOADED PHOTOGRAPHS ONLY ─────────────────────────
  photos: {
    slideshowIntervalMs: 6500,
    approved: {
      smilingClose: '/images/gg-smiling-close.jpg',
      fullBouquet: '/images/gg-full-bouquet.jpg',
      closeMehndi: '/images/gg-close-mehndi.jpg',
      handHold: '/images/gg-hand-hold.jpg',
      foreheadMehndi: '/images/gg-forehead-mehndi.jpg',
      gardenSeated: '/images/gg-garden-seated.jpg',
      brideBouquet: '/images/gg-bride-bouquet.jpg',
      mehndiShow: '/images/gg-mehndi-show.jpg',
      seatedMehndi: '/images/gg-seated-mehndi.jpg',
      bouquetTouch: '/images/gg-bouquet-touch.jpg',
    },
    sections: {
      welcomeFeatured: '/images/gg-smiling-close.jpg',
      heroPrimary: '/images/gg-full-bouquet.jpg',
      heroAccent: '/images/gg-close-mehndi.jpg',
      countdownSlides: [
        '/images/gg-hand-hold.jpg',
        '/images/gg-forehead-mehndi.jpg',
        '/images/gg-garden-seated.jpg',
      ],
      invitationMain: '/images/gg-garden-seated.jpg',
      invitationLeft: '/images/gg-bride-bouquet.jpg',
      invitationRight: '/images/gg-mehndi-show.jpg',
      locationSlides: [
        '/images/gg-seated-mehndi.jpg',
        '/images/gg-full-bouquet.jpg',
      ],
      moments: {
        featured: '/images/gg-seated-mehndi.jpg',
        collageOne: '/images/gg-close-mehndi.jpg',
        collageTwo: '/images/gg-bouquet-touch.jpg',
        collageThree: '/images/gg-bride-bouquet.jpg',
        collageFour: '/images/gg-forehead-mehndi.jpg',
        collageFive: '/images/gg-hand-hold.jpg',
      },
      thankYouFeatured: '/images/gg-bouquet-touch.jpg',
    },
  },

  // ── Bilingual Copy (English & Hindi ONLY) ──────────────────────────────────
  text: {
    ganeshInvocation: {
      en: '॥ श्री गणेशाय नमः ॥',
      hi: '॥ श्री गणेशाय नमः ॥',
    },
    ganeshShloka: {
      en: 'Vakratunda Mahakaya Suryakoti Samaprabha, Nirvighnam Kuru Me Deva Sarva-Karyeshu Sarvada',
      hi: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    },
    coupleTitle: {
      en: 'Ganesh Weds Gayatri',
      hi: 'गणेश संग गायत्री',
    },
    nav: {
      home: { en: 'Home', hi: 'मुख्य' },
      countdown: { en: 'Countdown', hi: 'शुभ घड़ी' },
      invitation: { en: 'Invitation', hi: 'निमंत्रण' },
      location: { en: 'Venue', hi: 'विवाह स्थल' },
      moments: { en: 'Moments', hi: 'खूबसूरत पल' },
      thankYou: { en: 'With Love', hi: 'आभार' },
    },
    welcome: {
      eyebrow: {
        en: 'Wedding Invitation',
        hi: 'शुभ विवाह निमंत्रण',
      },
      subtitle: {
        en: 'With the blessings of Almighty and our beloved elders',
        hi: 'ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से',
      },
      openButton: {
        en: 'Open Invitation',
        hi: 'निमंत्रण खोलें',
      },
    },
    hero: {
      eyebrow: {
        en: 'Save The Date',
        hi: 'शुभ तिथि स्मरण रखें',
      },
      tagline: {
        en: 'You Are Cordially Invited To Celebrate The Wedding Of',
        hi: 'आप सभी को इस पावन विवाह समारोह में सपरिवार सादर आमंत्रित किया जाता है',
      },
      scrollLabel: {
        en: 'Scroll To Explore',
        hi: 'नीचे स्क्रॉल करें',
      },
    },
    countdown: {
      eyebrow: {
        en: 'Counting Down To Forever',
        hi: 'शुभ मिलन की प्रतीक्षा',
      },
      heading: {
        en: 'Until We Say Yes Forever',
        hi: 'उस पावन शुभ घड़ी में शेष समय',
      },
      subtext: {
        en: 'Counting down to 31st December 2026 (IST) as we prepare to celebrate this sacred union with you.',
        hi: '31 दिसंबर 2026 (IST) की उस पावन घड़ी तक, जब हम आपके साथ इस पवित्र बंधन का उत्सव मनाएंगे।',
      },
      units: {
        days: { en: 'Days', hi: 'दिन' },
        hours: { en: 'Hours', hi: 'घंटे' },
        minutes: { en: 'Minutes', hi: 'मिनट' },
        seconds: { en: 'Seconds', hi: 'सेकंड' },
      },
      passedTitle: {
        en: 'The Wedding Day Is Here!',
        hi: 'शुभ विवाह दिवस आ गया है!',
      },
      passedMessage: {
        en: 'Thank you for showering us with your endless love, warmth, and blessings as we begin our new journey together.',
        hi: 'हमारे नवजीवन की इस सुंदर शुरुआत पर आपके अपार स्नेह और आशीर्वाद के लिए हृदय से धन्यवाद।',
      },
    },
    invitation: {
      eyebrow: {
        en: 'Royal Patrika',
        hi: 'विवाह पत्रिका',
      },
      heading: {
        en: 'Wedding Invitation Card',
        hi: 'शुभ विवाह निमंत्रण पत्र',
      },
      requestLine: {
        en: 'With divine blessings of our families, we joyfully invite you and your loved ones to grace the auspicious wedding ceremony of',
        hi: 'परमपिता परमेश्वर की असीम अनुकंपा एवं परिवारजनों के स्नेह से हम आपको सपरिवार इस मांगलिक विवाह समारोह में सादर आमंत्रित करते हैं',
      },
      weds: {
        en: 'Weds',
        hi: 'संग',
      },
      message: {
        en: 'Your presence and heartfelt blessings are the greatest gift we could ask for as two souls and two families unite in love and tradition.',
        hi: 'दो आत्माओं और दो परिवारों के इस पावन मिलन के अवसर पर आपकी गरिमामयी उपस्थिति एवं शुभाशीर्वाद ही हमारे लिए सबसे बड़ा उपहार है।',
      },
      dateLabel: { en: 'Date', hi: 'दिनांक' },
      timeLabel: { en: 'Time', hi: 'समय' },
      venueLabel: { en: 'Venue', hi: 'स्थल' },
      programTitle: {
        en: 'Wedding Ceremony Details',
        hi: 'मांगलिक कार्यक्रम विवरण',
      },
      complimentsLabel: {
        en: 'With Best Compliments From',
        hi: 'दर्शनाभिलाषी',
      },
      complimentsText: {
        en: 'All Relatives & Well-Wishers of Both Families',
        hi: 'समस्त परिवारजन एवं स्नेहीजन',
      },
      downloadButton: {
        en: 'Download Invitation PDF',
        hi: 'निमंत्रण पत्र PDF डाउनलोड करें',
      },
      downloadingLabel: {
        en: 'Preparing Your PDF...',
        hi: 'PDF तैयार हो रही है...',
      },
    },
    location: {
      eyebrow: {
        en: 'The Venue',
        hi: 'विवाह स्थल',
      },
      heading: {
        en: 'Where We Celebrate',
        hi: 'शुभ विवाह समारोह स्थल',
      },
      addressLabel: { en: 'Venue Location', hi: 'विवाह स्थल' },
      dateTimeLabel: { en: 'Wedding Date', hi: 'शुभ विवाह दिनांक' },
      directionsButton: {
        en: 'Get Directions',
        hi: 'दिशा-निर्देश प्राप्त करें',
      },
      viewMapNote: {
        en: 'Tap below to open Kala Kendra directly in Google Maps.',
        hi: 'कला केंद्र का मार्ग देखने के लिए नीचे क्लिक करें।',
      },
    },
    moments: {
      eyebrow: {
        en: 'Our Beautiful Moments',
        hi: 'हमारे खूबसूरत पल',
      },
      displayLine1: {
        en: 'BLISS &',
        hi: 'आनंद एवं',
      },
      displayLine2: {
        en: 'RADIANCE',
        hi: 'तेजस्विता',
      },
      subheading: {
        en: 'Our Story, Our Moments',
        hi: 'हमारी कहानी, हमारे पल',
      },
      paragraph: {
        en: 'Every picture holds a beautiful memory, every smile tells a story, and every moment brings us closer to forever. These are the little moments that make our journey special.',
        hi: 'हर तस्वीर एक खूबसूरत याद संजोती है, हर मुस्कान एक कहानी कहती है, और हर पल हमें साथ बिताने वाले कल के और करीब लाता है। यही छोटे-छोटे पल हमारी यात्रा को विशेष बनाते हैं।',
      },
      captions: {
        featured: { en: 'Grace & Quiet Joy', hi: 'सौम्यता और शांत आनंद' },
        one: { en: 'Written In Mehndi', hi: 'मेहंदी में रची खुशियां' },
        two: { en: 'A Promise Of Forever', hi: 'सदा साथ रहने का वादा' },
        three: { en: 'Radiant In Grace', hi: 'सौंदर्य की आभा' },
        four: { en: 'Close To My Heart', hi: 'हृदय के करीब' },
        five: { en: 'Hand In Hand', hi: 'हाथों में हाथ' },
      },
    },
    thankYou: {
      eyebrow: {
        en: 'With Gratitude & Love',
        hi: 'सस्नेह आभार',
      },
      heading: {
        en: 'Thank You For Being Part Of Our Celebration',
        hi: 'हमारे उत्सव का हिस्सा बनने के लिए धन्यवाद',
      },
      message: {
        en: 'We eagerly look forward to welcoming you with warmth, joy, and timeless memories as we step into a lifetime of togetherness.',
        hi: 'जीवन भर की इस नई शुरुआत में हम आपके आत्मीय स्वागत, आनंद और अमूल्य स्मृतियों की उत्सुकता से प्रतीक्षा कर रहे हैं।',
      },
      signature: {
        en: 'With Warm Regards',
        hi: 'सादर नमस्कार एवं स्नेह सहित',
      },
      footerNote: {
        en: 'Crafted with love for family & friends',
        hi: 'परिवार और मित्रों के लिए स्नेहपूर्वक निर्मित',
      },
    },
  },
} as const;
