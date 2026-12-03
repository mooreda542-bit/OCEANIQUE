import React from 'react';
import { ArrowRight, Play, Star } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroSectionProps {
  onOpenReservation: () => void;
  onOpenStoryVideo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenReservation,
  onOpenStoryVideo,
}) => {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-[590px] lg:min-h-[650px] pt-24 pb-16 lg:pb-20 flex items-center overflow-hidden bg-[#0B0907]"
    >
      {/* Background Hero Seafood Photography */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/hero-seafood-cloche.jpg"
          alt={t.hero.heroImgAlt}
          className={`w-full h-full object-cover object-[76%_65%] sm:object-[72%_center] lg:object-right opacity-95 ${
            isRtl ? '-scale-x-100' : ''
          }`}
        />
        {/* Mobile readability scrim */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,9,7,0.88) 0%, rgba(11,9,7,0.78) 48%, rgba(11,9,7,0.58) 78%, #0B0907 100%)',
          }}
        />
        {/* Desktop dark editorial scrim adapting to LTR/RTL */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background: isRtl
              ? 'linear-gradient(270deg, #0B0907 0%, #0B0907 27%, rgba(11,9,7,0.88) 44%, rgba(11,9,7,0.34) 64%, rgba(11,9,7,0.12) 86%, rgba(11,9,7,0.42) 100%)'
              : 'linear-gradient(90deg, #0B0907 0%, #0B0907 27%, rgba(11,9,7,0.88) 44%, rgba(11,9,7,0.34) 64%, rgba(11,9,7,0.12) 86%, rgba(11,9,7,0.42) 100%)',
          }}
        />
        {/* Top and bottom cinematic vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,9,7,0.75) 0%, rgba(11,9,7,0) 22%, rgba(11,9,7,0) 74%, #0B0907 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1260px] w-full mx-auto px-5 sm:px-8">
        <div className="max-w-[540px] text-start">
          <p
            className={`text-[11px] sm:text-xs uppercase text-[#B9ADA0] mb-4 font-medium ${
              isRtl ? 'tracking-[0.08em]' : 'tracking-[0.28em]'
            }`}
          >
            {t.hero.eyebrow}
          </p>

          <h1
            className={`font-serif font-normal ${
              isRtl
                ? 'text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.16]'
                : 'text-[44px] sm:text-[58px] lg:text-[66px] leading-[1.04] tracking-[-0.015em]'
            }`}
          >
            <span className="block text-[#F3EBDD]">{t.hero.titleLine1}</span>
            <span className="block italic text-[#E5C992]">
              {t.hero.titleLine2}
            </span>
            <span className="block text-[#F3EBDD]">{t.hero.titleLine3}</span>
          </h1>

          <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.7] text-[#B9ADA0] max-w-[430px]">
            {t.hero.description}
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[13.5px] font-medium gold-btn cursor-pointer"
            >
              <span>{t.hero.reserveCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={onOpenStoryVideo}
              className="inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-[13.5px] font-medium text-[#F3EBDD] bg-[#17120E]/80 border border-[#5B4227] hover:border-[#C9A46B] hover:bg-[#211811]/90 transition-colors cursor-pointer"
            >
              <span className="w-5 h-5 rounded-full bg-[#F3EBDD] text-[#0B0907] flex items-center justify-center">
                <Play className="w-2.5 h-2.5 fill-current ms-0.5 rtl:rotate-180" />
              </span>
              <span>{t.hero.watchStoryCta}</span>
            </button>
          </div>

          {/* Stats Row */}
          <div className="mt-10 sm:mt-12 flex items-center gap-6 sm:gap-9">
            <div>
              <div className="font-serif text-[26px] sm:text-[30px] leading-none text-[#F3EBDD]">
                {t.hero.stats.awardsValue}
              </div>
              <div className="text-[11px] text-[#B9ADA0] mt-1.5 tracking-wide">
                {t.hero.stats.awardsLabel}
              </div>
            </div>

            <div className="h-9 w-px bg-[#5B4227]/70" aria-hidden="true" />

            <div>
              <div className="font-serif text-[26px] sm:text-[30px] leading-none text-[#F3EBDD]">
                {t.hero.stats.dishesValue}
              </div>
              <div className="text-[11px] text-[#B9ADA0] mt-1.5 tracking-wide">
                {t.hero.stats.dishesLabel}
              </div>
            </div>

            <div className="h-9 w-px bg-[#5B4227]/70" aria-hidden="true" />

            <div>
              <div className="font-serif text-[26px] sm:text-[30px] leading-none text-[#F3EBDD] inline-flex items-center gap-1.5">
                <span>{t.hero.stats.ratingValue}</span>
                <Star className="w-4 h-4 text-[#E5C992] fill-[#E5C992]" />
              </div>
              <div className="text-[11px] text-[#B9ADA0] mt-1.5 tracking-wide">
                {t.hero.stats.ratingLabel}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
