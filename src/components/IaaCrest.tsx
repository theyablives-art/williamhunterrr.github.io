import React from 'react';

interface IaaCrestProps {
  size?: number;
  className?: string;
}

export const IaaCrest: React.FC<IaaCrestProps> = ({ size = 40, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="iaaGoldGrad" x1="12" y1="10" x2="88" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DEC27D" />
          <stop offset="50%" stopColor="#C5A45A" />
          <stop offset="100%" stopColor="#8F7132" />
        </linearGradient>
        <radialGradient id="iaaNavyCore" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#0E2140" />
          <stop offset="65%" stopColor="#040B18" />
          <stop offset="100%" stopColor="#020611" />
        </radialGradient>
      </defs>

      {/* Outer Medallion */}
      <circle cx="50" cy="50" r="47" fill="url(#iaaNavyCore)" stroke="url(#iaaGoldGrad)" strokeWidth="2.2" />
      <circle cx="50" cy="50" r="41" stroke="url(#iaaGoldGrad)" strokeWidth="0.9" strokeOpacity="0.65" />

      {/* Tactical Compass Cardinal Ticks */}
      <path
        d="M50 5V11M50 89V95M5 50H11M89 50H95"
        stroke="url(#iaaGoldGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18.2 18.2L22 22M78 78L81.8 81.8M81.8 18.2L78 22M22 78L18.2 81.8"
        stroke="url(#iaaGoldGrad)"
        strokeWidth="1.1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />

      {/* Inner Shield & Meridian Arcs */}
      <circle cx="50" cy="50" r="32" stroke="url(#iaaGoldGrad)" strokeWidth="1.1" strokeOpacity="0.85" />
      <ellipse cx="50" cy="50" rx="16" ry="32" stroke="url(#iaaGoldGrad)" strokeWidth="0.75" strokeOpacity="0.38" />
      <path d="M18 50H82" stroke="url(#iaaGoldGrad)" strokeWidth="0.75" strokeOpacity="0.38" />
      <path d="M23 35H77M23 65H77" stroke="url(#iaaGoldGrad)" strokeWidth="0.65" strokeOpacity="0.28" />

      {/* Shield Silhouette Center */}
      <path
        d="M50 24L70 31V49C70 62.5 61.5 72.5 50 77C38.5 72.5 30 62.5 30 49V31L50 24Z"
        fill="#020611"
        fillOpacity="0.82"
        stroke="url(#iaaGoldGrad)"
        strokeWidth="1.5"
      />

      {/* Top Star / Chevron */}
      <path
        d="M50 30L52.2 35.5H57.8L53.3 38.8L55 44.2L50 40.9L45 44.2L46.7 38.8L42.2 35.5H47.8L50 30Z"
        fill="url(#iaaGoldGrad)"
      />

      {/* IAA Monogram */}
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fill="url(#iaaGoldGrad)"
        fontFamily="Barlow Condensed, Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="1.8"
      >
        IAA
      </text>
    </svg>
  );
};
