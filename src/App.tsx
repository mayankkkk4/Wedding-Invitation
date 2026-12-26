import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { weddingConfig, type Language } from './config/weddingConfig';
import { WelcomeScreen } from './components/WelcomeScreen';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { InvitationCardSection } from './components/InvitationCardSection';
import { LocationSection } from './components/LocationSection';
import { OurMomentsSection } from './components/OurMomentsSection';
import { ThankYouSection } from './components/ThankYouSection';
import { LanguageSwitcher } from './components/LanguageSwitcher';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [isOpened, setIsOpened] = useState(false);

  // Sync HTML lang attribute & document title cleanly on language switch (no reload)
  useEffect(() => {
    document.documentElement.lang = language;
    const names = `${weddingConfig.groom.firstName[language]} & ${weddingConfig.bride.firstName[language]}`;
    document.title =
      language === 'hi'
        ? `${names} — शुभ विवाह निमंत्रण`
        : `${names} — Wedding Invitation`;
  }, [language]);

  // Prevent background scrolling while the opening screen covers the viewport
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navItems = [
    { href: '#home', label: weddingConfig.text.nav.home[language] },
    { href: '#countdown', label: weddingConfig.text.nav.countdown[language] },
    { href: '#invitation', label: weddingConfig.text.nav.invitation[language] },
    { href: '#location', label: weddingConfig.text.nav.location[language] },
    { href: '#moments', label: language === 'hi' ? 'खूबसूरत पल' : 'Moments' },
    { href: '#thank-you', label: weddingConfig.text.nav.thankYou[language] },
  ];

  return (
    <div className="min-h-screen bg-ivory text-ink relative">
      {/* Section 1: Welcome / Opening Screen */}
      <AnimatePresence>
        {!isOpened && (
          <WelcomeScreen
            language={language}
            onLanguageChange={setLanguage}
            onOpen={handleOpenInvitation}
          />
        )}
      </AnimatePresence>

      {/* Subtle Floating Navigation Bar & Language Switcher (shown after opening) */}
      {isOpened && (
        <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 flex items-center justify-between gap-4">
            {/* Compact Desktop Anchor Navigation */}
            <nav
              aria-label={language === 'hi' ? 'मुख्य नेविगेशन' : 'Primary Navigation'}
              className="hidden md:inline-flex pointer-events-auto items-center gap-1 rounded-full border border-gold/45 bg-ivory/94 px-2 py-1.5 shadow-soft"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3.5 py-1 rounded-full text-xs font-display tracking-[0.14em] uppercase text-ink/80 hover:text-sienna hover:bg-parchment/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Mobile brand monogram pill */}
            <a
              href="#home"
              className="md:hidden pointer-events-auto inline-flex items-center px-3.5 py-1.5 rounded-full border border-gold/50 bg-ivory/94 shadow-soft font-serif text-sm font-semibold text-sienna"
              aria-label={`${weddingConfig.groom.firstName[language]} & ${weddingConfig.bride.firstName[language]}`}
            >
              {weddingConfig.groom.firstName[language][0]}
              <span className="mx-1 text-gold italic">&amp;</span>
              {weddingConfig.bride.firstName[language][0]}
            </a>

            {/* Bilingual Language Switcher (EN | हिन्दी ONLY) */}
            <div className="pointer-events-auto">
              <LanguageSwitcher language={language} onChange={setLanguage} />
            </div>
          </div>
        </header>
      )}

      {/* Main Continuous Scrolling Wedding Invitation */}
      <main>
        {/* Section 2: Main Wedding Homepage */}
        <HeroSection language={language} isOpened={isOpened} />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

        {/* Section 3: Wedding Countdown */}
        <CountdownSection language={language} />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

        {/* Section 4: Wedding Invitation Card + Download PDF */}
        <InvitationCardSection language={language} />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

        {/* Section 5: Wedding Location + Google Maps */}
        <LocationSection language={language} />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

        {/* Section 6: Our Beautiful Moments (Editorial Photo Collage) */}
        <OurMomentsSection language={language} />

        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

        {/* Final Section: Thank You Section */}
        <ThankYouSection language={language} />
      </main>
    </div>
  );
}
