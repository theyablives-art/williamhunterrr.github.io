import React from 'react';
import { Briefcase, Building2, FileCheck2, User, X } from 'lucide-react';
import { IaaCrest } from './IaaCrest';
import type { TranslationContent } from '../data/translations';

interface PersonnelModalProps {
  t: TranslationContent;
  onClose: () => void;
}

export const PersonnelModal: React.FC<PersonnelModalProps> = ({ t, onClose }) => {
  const { personnelPanel } = t;

  const records = [
    {
      icon: <User className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personnelPanel.applicantLabel,
      value: personnelPanel.applicantValue,
    },
    {
      icon: <Building2 className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personnelPanel.departmentLabel,
      value: personnelPanel.departmentValue,
    },
    {
      icon: <Briefcase className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personnelPanel.applicationLabel,
      value: personnelPanel.applicationValue,
    },
    {
      icon: <FileCheck2 className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personnelPanel.statusLabel,
      value: personnelPanel.statusValue,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="personnel-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020611]/88 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#040B18] border border-[#C5A45A]/45 shadow-[0_24px_80px_rgba(0,0,0,0.85)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#C5A45A]/30 bg-[#020611]/85">
          <div className="flex items-center gap-3.5">
            <IaaCrest size={40} className="shrink-0" />
            <div>
              <h2
                id="personnel-modal-title"
                className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#F1F3F7]"
              >
                {personnelPanel.title}
              </h2>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C5A45A] mt-0.5">
                {personnelPanel.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={personnelPanel.close}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 border border-[#C5A45A]/55 bg-[#020611] text-[#F1F3F7] hover:bg-[#102446] hover:border-[#C5A45A] text-[11px] font-semibold tracking-[0.14em] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5 text-[#C5A45A]" aria-hidden="true" />
            <span>{personnelPanel.close}</span>
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-3.5">
          {records.map((rec) => (
            <div
              key={rec.label}
              className="bg-[#081224] border border-[#102446] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            >
              <div className="flex items-center gap-2.5">
                {rec.icon}
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A8B2C3]">
                  {rec.label}
                </span>
              </div>
              <span className="text-sm sm:text-[15px] font-semibold text-[#F1F3F7]">
                {rec.value}
              </span>
            </div>
          ))}

          <p className="pt-2 text-xs leading-[1.6] text-[#A8B2C3]">
            {personnelPanel.notice}
          </p>
        </div>
      </div>
    </div>
  );
};
