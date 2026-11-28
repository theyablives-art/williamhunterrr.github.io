import React from 'react';
import { IaaCrest } from './IaaCrest';
import type { Language, TranslationContent } from '../data/translations';

interface TopNavProps {
  t: TranslationContent;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenStrengths: () => void;
  onOpenPersonnel: () => void;
  onScrollToAskAi: () => void;
  activeModal: 'strengths' | 'personnel' | null;
}

export const TopNav: React.FC<TopNavProps> = ({
  t,
  language,
  onLanguageChange,
  onOpenStrengths,
  onOpenPersonnel,
  onScrollToAskAi,
  activeModal,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#C5A45A]/25 bg-[#020611]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 py-2.5">
        {/* LEFT / START ZONE: Circular IAA Logo + Agency Name + Subtle Gold Divider */}
        <div className="flex items-center gap-3 min-w-0">
          <IaaCrest size={34} className="shrink-0" />
          <span className="font-display text-xs sm:text-sm md:text-base font-semibold tracking-[0.16em] text-[#F1F3F7] whitespace-nowrap truncate">
            {t.agencyName}
          </span>
          <span
            aria-hidden="true"
            className="hidden xl:inline-block h-5 w-[1px] bg-[#C5A45A]/45 mx-1 shrink-0"
          />
        </div>

        {/* CENTER ZONE: Classification Label */}
        <div className="hidden xl:flex items-center justify-center shrink-0">
          <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C5A45A] whitespace-nowrap">
            {t.classificationLabel}
          </span>
        </div>

        {/* RIGHT / END ZONE: Language Switchers & Navigation Action Buttons */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-1.5 sm:gap-2 shrink-0"
        >
          <div className="flex items-center border border-[#C5A45A]/40 bg-[#020611]/85">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A45A] ${
                language === 'en'
                  ? 'bg-[#C5A45A] text-[#020611]'
                  : 'text-[#A8B2C3] hover:text-[#F1F3F7] hover:bg-[#081224]'
              }`}
            >
              {t.nav.english}
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ar')}
              aria-pressed={language === 'ar'}
              className={`min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A45A] ${
                language === 'ar'
                  ? 'bg-[#C5A45A] text-[#020611]'
                  : 'text-[#A8B2C3] hover:text-[#F1F3F7] hover:bg-[#081224]'
              }`}
            >
              {t.nav.arabic}
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenStrengths}
            aria-expanded={activeModal === 'strengths'}
            className={`hidden md:inline-flex items-center justify-center min-h-[36px] px-3 text-[11px] font-semibold tracking-[0.14em] border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A45A] ${
              activeModal === 'strengths'
                ? 'border-[#C5A45A] bg-[#102446] text-[#F1F3F7]'
                : 'border-[#C5A45A]/45 bg-[#020611]/75 text-[#F1F3F7] hover:border-[#C5A45A] hover:bg-[#081224]'
            }`}
          >
            {t.nav.myStrengths}
          </button>

          <button
            type="button"
            onClick={onOpenPersonnel}
            aria-expanded={activeModal === 'personnel'}
            className={`hidden md:inline-flex items-center justify-center min-h-[36px] px-3 text-[11px] font-semibold tracking-[0.14em] border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A45A] ${
              activeModal === 'personnel'
                ? 'border-[#C5A45A] bg-[#102446] text-[#F1F3F7]'
                : 'border-[#C5A45A]/45 bg-[#020611]/75 text-[#F1F3F7] hover:border-[#C5A45A] hover:bg-[#081224]'
            }`}
          >
            {t.nav.personnel}
          </button>

          <button
            type="button"
            onClick={onScrollToAskAi}
            className="hidden md:inline-flex items-center justify-center min-h-[36px] px-3 text-[11px] font-semibold tracking-[0.14em] border border-[#C5A45A]/65 bg-[#040B18] text-[#C5A45A] hover:border-[#C5A45A] hover:bg-[#C5A45A] hover:text-[#020611] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A45A]"
          >
            {t.nav.askAi}
          </button>
        </nav>
      </div>

      {/* Compact Mobile Action Strip */}
      <div className="flex md:hidden items-center justify-between gap-2 px-4 pb-2 border-t border-[#C5A45A]/15 pt-1.5 overflow-x-auto">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenStrengths}
            className="min-h-[32px] px-2.5 text-[10px] font-semibold tracking-[0.12em] border border-[#C5A45A]/45 bg-[#040B18]/90 text-[#F1F3F7] hover:border-[#C5A45A] whitespace-nowrap"
          >
            {t.nav.myStrengths}
          </button>
          <button
            type="button"
            onClick={onOpenPersonnel}
            className="min-h-[32px] px-2.5 text-[10px] font-semibold tracking-[0.12em] border border-[#C5A45A]/45 bg-[#040B18]/90 text-[#F1F3F7] hover:border-[#C5A45A] whitespace-nowrap"
          >
            {t.nav.personnel}
          </button>
          <button
            type="button"
            onClick={onScrollToAskAi}
            className="min-h-[32px] px-2.5 text-[10px] font-semibold tracking-[0.12em] border border-[#C5A45A]/65 bg-[#040B18]/90 text-[#C5A45A] hover:bg-[#C5A45A] hover:text-[#020611] whitespace-nowrap"
          >
            {t.nav.askAi}
          </button>
        </div>
      </div>
    </header>
  );
};
