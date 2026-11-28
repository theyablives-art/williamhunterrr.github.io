import React from 'react';
import { motion } from 'motion/react';

export const WavingRobot: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <svg
        width="136"
        height="152"
        viewBox="0 0 136 152"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="robotBodyGrad" x1="34" y1="20" x2="102" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#102446" />
            <stop offset="55%" stopColor="#081224" />
            <stop offset="100%" stopColor="#040B18" />
          </linearGradient>
          <linearGradient id="robotGoldGrad" x1="20" y1="10" x2="115" y2="135" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DEC27D" />
            <stop offset="50%" stopColor="#C5A45A" />
            <stop offset="100%" stopColor="#8F7132" />
          </linearGradient>
        </defs>

        {/* Subtle ground shadow */}
        <ellipse cx="64" cy="144" rx="34" ry="5" fill="#000000" fillOpacity="0.55" />

        {/* Antenna */}
        <line x1="64" y1="12" x2="64" y2="25" stroke="url(#robotGoldGrad)" strokeWidth="2.5" strokeLinecap="round" />
        <motion.circle
          cx="64"
          cy="10"
          r="4.2"
          fill="#C5A45A"
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Robot Head */}
        <rect
          x="36"
          y="25"
          width="56"
          height="42"
          rx="10"
          fill="url(#robotBodyGrad)"
          stroke="url(#robotGoldGrad)"
          strokeWidth="2"
        />

        {/* Ear Sensors */}
        <rect x="30" y="39" width="6" height="14" rx="2" fill="#081224" stroke="url(#robotGoldGrad)" strokeWidth="1.5" />
        <rect x="92" y="39" width="6" height="14" rx="2" fill="#081224" stroke="url(#robotGoldGrad)" strokeWidth="1.5" />

        {/* Visor Screen */}
        <rect x="43" y="33" width="42" height="22" rx="6" fill="#020611" stroke="#C5A45A" strokeOpacity="0.5" strokeWidth="1.2" />

        {/* Glowing Gold Eyes */}
        <motion.rect
          x="51"
          y="40"
          width="7"
          height="8"
          rx="2.5"
          fill="#C5A45A"
          animate={{ scaleY: [1, 1, 0.15, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
          style={{ transformOrigin: '54.5px 44px' }}
        />
        <motion.rect
          x="70"
          y="40"
          width="7"
          height="8"
          rx="2.5"
          fill="#C5A45A"
          animate={{ scaleY: [1, 1, 0.15, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
          style={{ transformOrigin: '73.5px 44px' }}
        />

        {/* Neck */}
        <rect x="56" y="67" width="16" height="8" fill="#040B18" stroke="#C5A45A" strokeOpacity="0.6" strokeWidth="1.2" />

        {/* Left Resting Arm */}
        <path
          d="M34 80C26 82 23 93 24 108C24.5 113 28 116 32 115C35 114 36 108 36 99"
          fill="url(#robotBodyGrad)"
          stroke="url(#robotGoldGrad)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="29" cy="116" r="5" fill="#081224" stroke="url(#robotGoldGrad)" strokeWidth="1.5" />

        {/* Torso Chassis */}
        <rect
          x="35"
          y="75"
          width="58"
          height="48"
          rx="9"
          fill="url(#robotBodyGrad)"
          stroke="url(#robotGoldGrad)"
          strokeWidth="2"
        />

        {/* Chest IAA Plate */}
        <rect x="46" y="85" width="36" height="22" rx="4" fill="#020611" stroke="#C5A45A" strokeOpacity="0.55" strokeWidth="1.2" />
        <text
          x="64"
          y="100"
          textAnchor="middle"
          fill="#C5A45A"
          fontFamily="Barlow Condensed, Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="13"
          letterSpacing="1.6"
        >
          IAA AI
        </text>

        {/* Lower Legs / Base */}
        <rect x="44" y="123" width="14" height="17" rx="3" fill="#081224" stroke="url(#robotGoldGrad)" strokeWidth="1.6" />
        <rect x="70" y="123" width="14" height="17" rx="3" fill="#081224" stroke="url(#robotGoldGrad)" strokeWidth="1.6" />

        {/* Animated Waving Right Arm (Pivoting at Shoulder (95, 81)) */}
        <motion.g
          style={{ transformOrigin: '95px 81px' }}
          animate={{ rotate: [0, -24, 14, -22, 10, 0] }}
          transition={{
            duration: 1.9,
            repeat: Infinity,
            repeatDelay: 0.7,
            ease: 'easeInOut',
          }}
        >
          {/* Shoulder Joint */}
          <circle cx="95" cy="81" r="5.5" fill="#081224" stroke="url(#robotGoldGrad)" strokeWidth="1.6" />
          {/* Raised Upper & Forearm */}
          <path
            d="M97 79L112 62L117 42"
            stroke="url(#robotGoldGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M97 79L112 62L117 42"
            stroke="#081224"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Waving Hand */}
          <circle cx="118" cy="39" r="6.5" fill="#081224" stroke="url(#robotGoldGrad)" strokeWidth="1.8" />
          <line x1="115" y1="33" x2="113" y2="27" stroke="url(#robotGoldGrad)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="119" y1="32" x2="120" y2="26" stroke="url(#robotGoldGrad)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="123" y1="34" x2="126" y2="29" stroke="url(#robotGoldGrad)" strokeWidth="1.8" strokeLinecap="round" />
        </motion.g>
      </svg>
    </div>
  );
};
