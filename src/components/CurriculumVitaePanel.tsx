import React from 'react';
import { Briefcase, Calendar, Globe, User, Users, X } from 'lucide-react';
import { IaaCrest } from './IaaCrest';
import { StrengthIcon } from './StrengthIcon';
import type { Language, TranslationContent } from '../data/translations';

interface CurriculumVitaePanelProps {
  t: TranslationContent;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onClose: () => void;
}

const SectionHeader: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <div className="flex items-center gap-3 mb-4">
    <span className="font-display text-sm font-bold tracking-[0.18em] text-[#C5A45A] tabular-nums shrink-0">
      {number}
    </span>
    <span aria-hidden="true" className="text-[#C5A45A]/60 text-xs">—</span>
    <h3 className="font-display text-base sm:text-lg font-semibold tracking-[0.14em] text-[#F1F3F7]">
      {title}
    </h3>
    <span aria-hidden="true" className="h-[1px] flex-1 bg-gradient-to-r from-[#C5A45A]/45 to-transparent" />
  </div>
);

export const CurriculumVitaePanel: React.FC<CurriculumVitaePanelProps> = ({
  t,
  language,
  onLanguageChange,
  onClose,
}) => {
  const { cv } = t;
  const {
    personalDetails,
    professionalProfile,
    professionalExperience,
    coreStrengths,
    applicationStatement,
    applicantDeclaration,
  } = cv.sections;

  const personalItems = [
    {
      icon: <User className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personalDetails.fullNameLabel,
      value: personalDetails.fullNameValue,
    },
    {
      icon: <Calendar className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personalDetails.ageLabel,
      value: personalDetails.ageValue,
    },
    {
      icon: <Globe className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personalDetails.nationLabel,
      value: personalDetails.nationValue,
    },
    {
      icon: <Users className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personalDetails.tribeLabel,
      value: personalDetails.tribeValue,
    },
    {
      icon: <Briefcase className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />,
      label: personalDetails.positionLabel,
      value: personalDetails.positionValue,
      spanTwo: true,
    },
  ];

  return (
    <section
      aria-label={cv.heading}
      className="relative flex flex-col w-full bg-[#040B18]/97 border border-[#C5A45A]/35 shadow-[0_24px_70px_rgba(0,0,0,0.8)] backdrop-blur-md"
    >
      {/* CV HEADER */}
      <div className="px-5 sm:px-8 pt-6 pb-5 bg-[#020611]/85">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <IaaCrest size={52} className="shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.12em] text-[#F1F3F7] leading-tight">
                {cv.heading}
              </h2>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#C5A45A] mt-1">
                {cv.subheading}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center border border-[#C5A45A]/40 bg-[#020611]">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`min-h-[36px] px-2.5 text-[11px] font-semibold tracking-[0.1em] transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#C5A45A] text-[#020611]'
                    : 'text-[#A8B2C3] hover:text-[#F1F3F7]'
                }`}
              >
                {t.nav.english}
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ar')}
                className={`min-h-[36px] px-2.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  language === 'ar'
                    ? 'bg-[#C5A45A] text-[#020611]'
                    : 'text-[#A8B2C3] hover:text-[#F1F3F7]'
                }`}
              >
                {t.nav.arabic}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={cv.close}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 border border-[#C5A45A]/55 bg-[#020611] text-[#F1F3F7] hover:bg-[#102446] hover:border-[#C5A45A] text-[11px] font-semibold tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5 text-[#C5A45A]" aria-hidden="true" />
              <span>{cv.close}</span>
            </button>
          </div>
        </div>

        {/* Thin Gold Horizontal Divider */}
        <div
          aria-hidden="true"
          className="mt-5 h-[1px] w-full bg-gradient-to-r from-[#C5A45A]/80 via-[#C5A45A]/35 to-transparent"
        />
      </div>

      {/* CV BODY SECTIONS */}
      <div className="px-5 sm:px-8 py-7 space-y-9 md:max-h-[calc(100vh-12.5rem)] md:overflow-y-auto iaa-scrollbar">
        {/* 01 — PERSONAL DETAILS */}
        <div>
          <SectionHeader number={personalDetails.number} title={personalDetails.title} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {personalItems.map((item) => (
              <div
                key={item.label}
                className={`bg-[#081224] border border-[#102446] hover:border-[#C5A45A]/45 transition-colors p-4 ${
                  item.spanTwo ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  {item.icon}
                  <span className="text-[11px] font-semibold tracking-[0.15em] text-[#A8B2C3]">
                    {item.label}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] font-semibold text-[#F1F3F7] tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 02 — PROFESSIONAL PROFILE */}
        <div>
          <SectionHeader number={professionalProfile.number} title={professionalProfile.title} />
          <div className="bg-[#081224] border border-[#C5A45A]/25 p-5 sm:p-6 space-y-3.5">
            {professionalProfile.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm sm:text-[15px] leading-[1.7] text-[#F1F3F7]/92"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* 03 — PROFESSIONAL EXPERIENCE */}
        <div>
          <SectionHeader number={professionalExperience.number} title={professionalExperience.title} />
          <div className="bg-[#081224] border border-[#102446] p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-3 border-b border-[#C5A45A]/20">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C5A45A]">
                {professionalExperience.statusLabel}
              </span>
              <span className="text-sm font-semibold text-[#F1F3F7]">
                {professionalExperience.statusValue}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] leading-[1.65] text-[#A8B2C3]">
              {professionalExperience.description}
            </p>
          </div>
        </div>

        {/* 04 — CORE STRENGTHS */}
        <div>
          <SectionHeader number={coreStrengths.number} title={coreStrengths.title} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {coreStrengths.items.map((strength) => (
              <article
                key={strength.id}
                className="bg-[#081224] border border-[#102446] hover:border-[#C5A45A]/50 transition-colors p-4 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold tracking-[0.16em] text-[#C5A45A] tabular-nums">
                    {strength.number}
                  </span>
                  <span className="inline-flex items-center justify-center w-7 h-7 bg-[#020611] border border-[#C5A45A]/30 text-[#C5A45A]">
                    <StrengthIcon name={strength.iconName} className="w-3.5 h-3.5" />
                  </span>
                </div>
                <h4 className="font-display text-sm sm:text-[15px] font-semibold tracking-[0.08em] text-[#F1F3F7] mb-1.5">
                  {strength.title}
                </h4>
                <p className="text-xs sm:text-[13px] leading-[1.6] text-[#A8B2C3]">
                  {strength.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* 05 — APPLICATION STATEMENT */}
        <div>
          <SectionHeader number={applicationStatement.number} title={applicationStatement.title} />
          <div className="bg-[#081224] border border-[#C5A45A]/25 p-5 sm:p-6">
            <div className="space-y-3.5 mb-6">
              {applicationStatement.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-[15px] leading-[1.7] text-[#F1F3F7]/92"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C5A45A]/25">
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#C5A45A]">
                  {applicationStatement.applicantLabel}
                </span>
                <span className="block text-sm font-semibold tracking-[0.06em] text-[#F1F3F7] mt-1">
                  {applicationStatement.applicantValue}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#C5A45A]">
                  {applicationStatement.positionLabel}
                </span>
                <span className="block text-sm font-semibold tracking-[0.06em] text-[#F1F3F7] mt-1">
                  {applicationStatement.positionValue}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 06 — APPLICANT DECLARATION */}
        <div className="pb-2">
          <SectionHeader number={applicantDeclaration.number} title={applicantDeclaration.title} />
          <div className="bg-[#081224] border border-[#102446] p-5 sm:p-6">
            <p className="text-sm sm:text-[15px] leading-[1.7] text-[#F1F3F7]/92 mb-7">
              {applicantDeclaration.statement}
            </p>

            <div className="flex flex-wrap items-end justify-between gap-6 pt-2">
              <div className="min-w-[210px]">
                <p className="font-signature italic text-2xl sm:text-3xl text-[#F1F3F7] tracking-wide pb-1.5">
                  {applicantDeclaration.signatureText}
                </p>
                <div className="h-[1px] w-full bg-[#C5A45A]/75 mb-2" />
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#C5A45A]">
                  {applicantDeclaration.signatureLabel}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <IaaCrest size={50} />
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#A8B2C3]">
                  {applicantDeclaration.sealLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
