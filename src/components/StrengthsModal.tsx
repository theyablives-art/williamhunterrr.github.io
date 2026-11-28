import React from 'react';
import { X } from 'lucide-react';
import { IaaCrest } from './IaaCrest';
import { StrengthIcon } from './StrengthIcon';
import type { TranslationContent } from '../data/translations';

interface StrengthsModalProps {
  t: TranslationContent;
  onClose: () => void;
}

export const StrengthsModal: React.FC<StrengthsModalProps> = ({ t, onClose }) => {
  const { strengthsPanel, cv } = t;
  const items = cv.sections.coreStrengths.items;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="strengths-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020611]/88 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#040B18] border border-[#C5A45A]/45 shadow-[0_24px_80px_rgba(0,0,0,0.85)] max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#C5A45A]/30 bg-[#020611]/85">
          <div className="flex items-center gap-3.5">
            <IaaCrest size={40} className="shrink-0" />
            <div>
              <h2
                id="strengths-modal-title"
                className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#F1F3F7]"
              >
                {strengthsPanel.title}
              </h2>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C5A45A] mt-0.5">
                {strengthsPanel.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={strengthsPanel.close}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 border border-[#C5A45A]/55 bg-[#020611] text-[#F1F3F7] hover:bg-[#102446] hover:border-[#C5A45A] text-[11px] font-semibold tracking-[0.14em] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5 text-[#C5A45A]" aria-hidden="true" />
            <span>{strengthsPanel.close}</span>
          </button>
        </div>

        <div className="p-5 sm:p-7 overflow-y-auto iaa-scrollbar">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="bg-[#081224] border border-[#102446] hover:border-[#C5A45A]/55 transition-colors p-4 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold tracking-[0.16em] text-[#C5A45A] tabular-nums">
                    {item.number}
                  </span>
                  <span className="inline-flex items-center justify-center w-8 h-8 bg-[#020611] border border-[#C5A45A]/35 text-[#C5A45A]">
                    <StrengthIcon name={item.iconName} className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold tracking-[0.1em] text-[#F1F3F7] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-[1.6] text-[#A8B2C3]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
