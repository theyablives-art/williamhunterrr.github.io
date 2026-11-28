import React from 'react';
import { IaaCrest } from './IaaCrest';
import type { TranslationContent } from '../data/translations';

interface FooterProps {
  t: TranslationContent;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="relative z-10 w-full bg-[#020611]/98">
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C5A45A]/45 to-transparent"
      />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <IaaCrest size={28} className="shrink-0" />
          <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#F1F3F7]">
            {t.footer.agency}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-medium tracking-[0.18em] text-[#A8B2C3]">
          <span className="text-[#C5A45A]">{t.footer.portal}</span>
          <span aria-hidden="true" className="text-[#C5A45A]/50">·</span>
          <span>{t.footer.division}</span>
        </div>
      </div>
    </footer>
  );
};
