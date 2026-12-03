import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface OceaniqueLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const OceaniqueLogo: React.FC<OceaniqueLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const { t, isRtl } = useLanguage();
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Custom Minimalist Scallop Shell & Ocean Crest Emblem */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="oceaniqueGold" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E5C992" />
            <stop offset="55%" stopColor="#C9A46B" />
            <stop offset="100%" stopColor="#9B7542" />
          </linearGradient>
        </defs>
        <path
          d="M20 3.5C27.5 9.2 33.5 16.5 33.5 23.2C33.5 30.2 27.6 34.5 20 36.5C12.4 34.5 6.5 30.2 6.5 23.2C6.5 16.5 12.5 9.2 20 3.5Z"
          stroke="url(#oceaniqueGold)"
          strokeWidth="1.4"
        />
        <path
          d="M20 36.5V10.5"
          stroke="url(#oceaniqueGold)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M20 34.2C15.8 29.2 13 22.8 13 15.8"
          stroke="url(#oceaniqueGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M20 34.2C24.2 29.2 27 22.8 27 15.8"
          stroke="url(#oceaniqueGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M9.8 24.5C13.2 22.2 16.6 22.2 20 24.5C23.4 26.8 26.8 26.8 30.2 24.5"
          stroke="url(#oceaniqueGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="7.4" r="1.2" fill="#E5C992" />
      </svg>

      <div className="flex flex-col text-start">
        <span
          className={`font-serif uppercase tracking-[0.16em] text-[#F3EBDD] leading-none ${
            size === 'lg'
              ? 'text-2xl'
              : size === 'sm'
              ? 'text-base'
              : 'text-[19px] sm:text-[21px]'
          }`}
          style={{ fontFamily: 'var(--font-serif)', letterSpacing: '0.16em' }}
        >
          {t.brand.name}
        </span>
        <span
          className={`uppercase text-[#B9ADA0] leading-none mt-1.5 ${
            isRtl ? 'tracking-[0.04em]' : 'tracking-[0.27em]'
          } ${size === 'lg' ? 'text-[9.5px]' : 'text-[8px] sm:text-[8.5px]'}`}
        >
          {t.brand.subtitle}
        </span>
      </div>
    </div>
  );
};
