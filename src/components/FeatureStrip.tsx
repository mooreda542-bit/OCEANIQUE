import React from 'react';
import { Wine } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const FEATURE_ICONS = [
  <svg
    key="cloche"
    width="30"
    height="30"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-[#E5C992]"
    aria-hidden="true"
  >
    <path
      d="M6 22C6 16.477 10.477 12 16 12C21.523 12 26 16.477 26 22"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path d="M4 22H28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M6.5 25H25.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    <circle cx="16" cy="9.5" r="1.6" stroke="currentColor" strokeWidth="1.3" />
  </svg>,
  <Wine key="wine" className="w-[26px] h-[26px] text-[#E5C992]" strokeWidth={1.35} />,
  <svg
    key="shell"
    width="28"
    height="28"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-[#E5C992]"
    aria-hidden="true"
  >
    <path
      d="M16 6C21.5 9.5 25 14.5 25 19.5C25 23.5 21 26.5 16 26.5C11 26.5 7 23.5 7 19.5C7 14.5 10.5 9.5 16 6Z"
      stroke="currentColor"
      strokeWidth="1.35"
    />
    <path d="M16 26.5V11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M16 23L11.5 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M16 23L20.5 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>,
  <svg
    key="columns"
    width="28"
    height="28"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-[#E5C992]"
    aria-hidden="true"
  >
    <path d="M6 12L16 6L26 12H6Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
    <path d="M9 12V23M13.5 12V23M18.5 12V23M23 12V23" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M5 24.5H27" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>,
];

export const FeatureStrip: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative z-20 -mt-10 sm:-mt-12 pb-12 sm:pb-16">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden flex justify-center"
        aria-hidden="true"
      >
        <svg
          className="w-full max-w-[1440px] h-28 opacity-85"
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="goldArc1" x1="0" y1="60" x2="1440" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0B0907" stopOpacity="0" />
              <stop offset="20%" stopColor="#C9A46B" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#E5C992" stopOpacity="0.95" />
              <stop offset="80%" stopColor="#C9A46B" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0B0907" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 15C340 105 1100 105 1440 15" stroke="url(#goldArc1)" strokeWidth="1.4" />
          <path d="M0 24C360 112 1080 112 1440 24" stroke="url(#goldArc1)" strokeWidth="6" opacity="0.12" />
        </svg>
      </div>

      <div className="relative max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="glass-strip rounded-[22px] border border-[#5B4227]/85 px-4 sm:px-6 py-5 sm:py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0 lg:divide-x lg:divide-[#5B4227]/50">
            {t.features.map((feat, idx) => (
              <div
                key={feat.title}
                className="flex flex-col items-center justify-center text-center px-3 sm:px-5"
              >
                <div className="mb-2.5 flex items-center justify-center">
                  {FEATURE_ICONS[idx]}
                </div>
                <div className="text-[13.5px] font-medium text-[#F3EBDD] leading-snug">
                  {feat.title}
                </div>
                <div className="text-[12px] text-[#B9ADA0] leading-snug mt-0.5">
                  {feat.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
