import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, Eye, FileText } from 'lucide-react';
import { translations, type Language } from './data/translations';
import { TopNav } from './components/TopNav';
import { IaaCrest } from './components/IaaCrest';
import { AgentCutout } from './components/AgentCutout';
import { CurriculumVitaePanel } from './components/CurriculumVitaePanel';
import { AskAiSection } from './components/AskAiSection';
import { StrengthsModal } from './components/StrengthsModal';
import { PersonnelModal } from './components/PersonnelModal';
import { Footer } from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [hasEntered, setHasEntered] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<'strengths' | 'personnel' | null>(null);
  const cvMobileAnchorRef = useRef<HTMLDivElement | null>(null);

  const t = translations[language];
  const isRtl = t.dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
  }, [language, t.dir]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (activeModal) {
          setActiveModal(null);
        } else if (cvOpen) {
          setCvOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, cvOpen]);

  const handleOpenCv = () => {
    setCvOpen(true);
    if (window.innerWidth < 768) {
      window.setTimeout(() => {
        cvMobileAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  const handleCloseCv = () => {
    setCvOpen(false);
  };

  const handleCharacterClick = () => {
    if (cvOpen) {
      setCvOpen(false);
    } else {
      handleOpenCv();
    }
  };

  const handleScrollToAskAi = () => {
    const el = document.getElementById('ask-ai');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      dir={t.dir}
      className="min-h-screen flex flex-col bg-[#020611] text-[#F1F3F7] relative overflow-x-hidden"
    >
      <AnimatePresence mode="wait">
        {!hasEntered ? (
          /* CLASSIFIED ENTRY GATE SCREEN ("CLICK TO VIEW") */
          <motion.section
            key="entry-gate"
            aria-label={t.gate.subtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 bg-[#020611] overflow-hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(16, 36, 70, 0.24) 0%, rgba(4, 11, 24, 0.55) 45%, rgba(2, 6, 17, 1) 82%)',
                }}
              />
              <div className="absolute inset-0 iaa-grid-pattern opacity-60" />
              <div className="absolute top-12 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A45A]/30 to-transparent" />
              <div className="absolute bottom-12 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A45A]/30 to-transparent" />
            </div>

            {/* Language Switcher on Entry Gate */}
            <div className="absolute top-5 end-5 sm:top-7 sm:end-8 z-20 flex items-center border border-[#C5A45A]/40 bg-[#040B18]/90">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[36px] px-3 text-[11px] font-semibold tracking-[0.12em] transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#C5A45A] text-[#020611]'
                    : 'text-[#A8B2C3] hover:text-[#F1F3F7]'
                }`}
              >
                {t.nav.english}
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                aria-pressed={language === 'ar'}
                className={`min-h-[36px] px-3 text-[11px] font-semibold transition-colors cursor-pointer ${
                  language === 'ar'
                    ? 'bg-[#C5A45A] text-[#020611]'
                    : 'text-[#A8B2C3] hover:text-[#F1F3F7]'
                }`}
              >
                {t.nav.arabic}
              </button>
            </div>

            {/* Central Classified Dossier Gate */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-lg flex flex-col items-center text-center px-6 py-10 sm:px-10 sm:py-12 border border-[#C5A45A]/30 bg-[#040B18]/85 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            >
              <IaaCrest size={84} className="mb-6" />

              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#C5A45A] mb-2">
                {t.gate.subtitle}
              </span>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.14em] text-[#F1F3F7] mb-3">
                {t.gate.title}
              </h1>

              <div
                aria-hidden="true"
                className="h-[1px] w-36 bg-gradient-to-r from-transparent via-[#C5A45A]/65 to-transparent mb-4"
              />

              <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#A8B2C3] mb-8">
                {t.gate.applicant}
              </p>

              <button
                type="button"
                onClick={() => setHasEntered(true)}
                className="group inline-flex items-center justify-center gap-3 min-h-[48px] px-9 py-3.5 border border-[#C5A45A] bg-[#020611] text-[#F1F3F7] hover:bg-[#C5A45A] hover:text-[#020611] text-xs sm:text-sm font-semibold tracking-[0.22em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45A]"
              >
                <Eye className="w-4 h-4 shrink-0 text-[#C5A45A] group-hover:text-[#020611] transition-colors" aria-hidden="true" />
                <span>{t.gate.button}</span>
              </button>

              <span className="mt-4 text-[10px] font-medium tracking-[0.2em] text-[#A8B2C3]/75">
                {t.gate.hint}
              </span>
            </motion.div>
          </motion.section>
        ) : (
          /* FULL REVEALED IAA APPLICATION PORTAL */
          <motion.div
            key="main-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-screen flex flex-col"
          >
            {/* Top Classified Navigation */}
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <TopNav
                t={t}
                language={language}
                onLanguageChange={setLanguage}
                onOpenStrengths={() => setActiveModal('strengths')}
                onOpenPersonnel={() => setActiveModal('personnel')}
                onScrollToAskAi={handleScrollToAskAi}
                activeModal={activeModal}
              />
            </motion.div>

            {/* Main Cinematic Hero & Interactive Dossier Workspace */}
            <main className="relative flex-1 flex flex-col justify-center overflow-hidden">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 68% 35%, rgba(16, 36, 70, 0.22) 0%, rgba(4, 11, 24, 0.45) 45%, rgba(2, 6, 17, 1) 85%)',
                  }}
                />
                <div className="absolute inset-0 iaa-grid-pattern opacity-60" />

                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-10 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A45A]/30 to-transparent origin-center"
                />
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-10 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A45A]/25 to-transparent origin-center"
                />

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="absolute inset-0 flex items-center justify-center overflow-hidden"
                >
                  <span className="font-display font-bold uppercase tracking-[0.14em] text-[13vw] leading-none text-[#F1F3F7]/[0.02] whitespace-nowrap select-none">
                    {t.hero.fullNameSingleLine}
                  </span>
                </motion.div>
              </div>

              <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 py-6 md:py-10">
                <div className="flex flex-col md:flex-row items-center md:items-stretch justify-between gap-8 lg:gap-10 min-h-[calc(100vh-11rem)]">
                  {/* APPLICANT DETAILS COLUMN */}
                  <AnimatePresence initial={true}>
                    {!cvOpen && (
                      <motion.div
                        key="applicant-info"
                        initial={{ opacity: 0, x: isRtl ? 28 : -28 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: isRtl ? 32 : -32 }}
                        transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="order-2 md:order-1 w-full md:w-[50%] lg:w-[46%] flex flex-col justify-center py-2 md:py-8"
                      >
                        <div className="max-w-xl">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="h-[1px] w-8 bg-[#C5A45A]" aria-hidden="true" />
                            <span className="text-xs font-semibold tracking-[0.26em] text-[#C5A45A]">
                              {t.hero.applicantLabel}
                            </span>
                          </div>

                          <h1 className="font-display font-bold text-[#F1F3F7] tracking-[0.04em] leading-[0.95] text-[clamp(3.1rem,6vw,5.25rem)] mb-4">
                            <span className="block">{t.hero.firstName}</span>
                            <span className="block text-[#F1F3F7]">{t.hero.lastName}</span>
                          </h1>

                          <p className="font-display text-lg sm:text-xl font-semibold tracking-[0.12em] text-[#C5A45A] mb-6">
                            {t.hero.roleTitle}
                          </p>

                          <div
                            aria-hidden="true"
                            className="h-[1px] w-full max-w-md bg-gradient-to-r from-[#C5A45A]/55 via-[#C5A45A]/20 to-transparent mb-6"
                          />

                          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-6 max-w-lg">
                            <div>
                              <dt className="text-[11px] font-semibold tracking-[0.18em] text-[#A8B2C3]">
                                {t.hero.ageLabel}
                              </dt>
                              <dd className="text-sm sm:text-[15px] font-semibold text-[#F1F3F7] mt-1 tabular-nums">
                                {t.hero.ageValue}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[11px] font-semibold tracking-[0.18em] text-[#A8B2C3]">
                                {t.hero.nationLabel}
                              </dt>
                              <dd className="text-sm sm:text-[15px] font-semibold text-[#F1F3F7] mt-1">
                                {t.hero.nationValue}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[11px] font-semibold tracking-[0.18em] text-[#A8B2C3]">
                                {t.hero.tribeLabel}
                              </dt>
                              <dd className="text-sm sm:text-[15px] font-semibold text-[#F1F3F7] mt-1">
                                {t.hero.tribeValue}
                              </dd>
                            </div>
                          </dl>

                          <p className="text-sm sm:text-base leading-[1.7] text-[#A8B2C3] max-w-lg mb-8">
                            {t.hero.summary}
                          </p>

                          <div className="flex flex-wrap items-center gap-3.5">
                            <button
                              type="button"
                              onClick={handleOpenCv}
                              className="inline-flex items-center justify-center gap-3 min-h-[46px] px-7 py-3 border border-[#C5A45A] bg-[#040B18]/90 text-[#F1F3F7] hover:bg-[#C5A45A] hover:text-[#020611] text-xs sm:text-[13px] font-semibold tracking-[0.18em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45A]"
                            >
                              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.hero.openCvButton}</span>
                            </button>

                            <button
                              type="button"
                              onClick={handleScrollToAskAi}
                              className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 border border-[#C5A45A]/45 bg-[#020611]/85 text-[#C5A45A] hover:border-[#C5A45A] hover:text-[#F1F3F7] hover:bg-[#081224] text-xs sm:text-[13px] font-semibold tracking-[0.18em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45A]"
                            >
                              <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.nav.askAi}</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* INTERACTIVE CHARACTER COLUMN */}
                  <motion.div
                    layout="position"
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className={`order-1 flex flex-col items-center justify-center ${
                      cvOpen
                        ? 'md:order-1 w-full md:w-[35%] lg:w-[36%]'
                        : 'md:order-2 w-full md:w-[48%] lg:w-[50%]'
                    }`}
                  >
                    <AgentCutout
                      alt={t.hero.characterAlt}
                      clickPrompt={t.hero.clickCharacterPrompt}
                      isCvOpen={cvOpen}
                      onClick={handleCharacterClick}
                    />

                    <AnimatePresence>
                      {cvOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.3 }}
                          className="hidden md:flex flex-col items-center text-center mt-4 px-4"
                        >
                          <p className="font-display text-xl font-bold tracking-[0.14em] text-[#F1F3F7]">
                            {t.hero.fullNameSingleLine}
                          </p>
                          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C5A45A] mt-0.5">
                            {t.hero.roleTitle}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* CURRICULUM VITAE PANEL */}
                  <AnimatePresence>
                    {cvOpen && (
                      <motion.div
                        ref={cvMobileAnchorRef}
                        key="cv-panel"
                        initial={{ opacity: 0, x: isRtl ? -48 : 48 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: isRtl ? -48 : 48 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="order-3 md:order-2 w-full md:w-[65%] lg:w-[64%] flex items-stretch"
                      >
                        <CurriculumVitaePanel
                          t={t}
                          language={language}
                          onLanguageChange={setLanguage}
                          onClose={handleCloseCv}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </main>

            {/* Ask AI Section (Rules Gate -> Waving Robot + Bilingual Gemini Q&A) */}
            <AskAiSection t={t} language={language} />

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
            >
              <Footer t={t} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auxiliary Navigation Modals */}
      <AnimatePresence>
        {activeModal === 'strengths' && (
          <motion.div
            key="strengths-modal-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <StrengthsModal t={t} onClose={() => setActiveModal(null)} />
          </motion.div>
        )}

        {activeModal === 'personnel' && (
          <motion.div
            key="personnel-modal-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <PersonnelModal t={t} onClose={() => setActiveModal(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
