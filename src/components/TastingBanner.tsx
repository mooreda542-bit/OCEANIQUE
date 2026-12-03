import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface TastingBannerProps {
  onBookTasting: () => void;
}

export const TastingBanner: React.FC<TastingBannerProps> = ({
  onBookTasting,
}) => {
  const { t, isRtl } = useLanguage();

  return (
    <section id="tasting-menu" className="relative py-6 sm:py-10">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="relative rounded-[20px] border border-[#5B4227]/80 ltr:bg-gradient-to-r rtl:bg-gradient-to-l from-[#17120E] via-[#120D09] to-[#080605] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
          {/* Warm Subtle Bottom Gold Glow */}
          <div
            className="pointer-events-none absolute -bottom-16 start-10 w-72 h-36 rounded-full bg-[#C9A46B]/18 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 end-1/3 w-64 h-32 rounded-full bg-[#E5C992]/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Start Third: Stacked Serif Title */}
            <div className="lg:col-span-4 px-7 pt-7 pb-3 lg:py-9 lg:ps-10 text-start">
              <h2
                className={`font-serif italic font-normal ${
                  isRtl
                    ? 'text-[30px] sm:text-[34px] leading-[1.24]'
                    : 'text-[32px] sm:text-[36px] leading-[1.08]'
                }`}
              >
                <span className="block text-[#F3EBDD]">{t.tastingBanner.line1}</span>
                <span className="block text-[#E5C992]">{t.tastingBanner.line2}</span>
                <span className="block text-[#F3EBDD]">{t.tastingBanner.line3}</span>
              </h2>
            </div>

            {/* Middle Third: Description + CTA */}
            <div className="lg:col-span-4 px-7 pb-7 lg:px-4 lg:py-9 relative z-10 text-start">
              <p className="text-[13.5px] sm:text-[14px] leading-[1.7] text-[#B9ADA0] max-w-[300px]">
                {t.tastingBanner.description}
              </p>

              <button
                type="button"
                onClick={onBookTasting}
                className="mt-5 inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-medium gold-btn cursor-pointer"
              >
                <span>{t.tastingBanner.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={2} />
              </button>
            </div>

            {/* End Third: Seamless Sculptural Porcelain Tasting Dish */}
            <div className="lg:col-span-4 relative h-52 sm:h-60 lg:h-full min-h-[215px]">
              <img
                src="/images/tasting-dish.jpg"
                alt={t.tastingBanner.imgAlt}
                className={`w-full h-full object-cover object-center ${
                  isRtl ? 'lg:object-left -scale-x-100' : 'lg:object-right'
                }`}
              />
              <div
                className="hidden lg:block absolute inset-0 pointer-events-none"
                style={{
                  background: isRtl
                    ? 'linear-gradient(270deg, #100C09 0%, rgba(16,12,9,0.75) 20%, rgba(16,12,9,0) 55%)'
                    : 'linear-gradient(90deg, #100C09 0%, rgba(16,12,9,0.75) 20%, rgba(16,12,9,0) 55%)',
                }}
              />
              <div className="lg:hidden absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#130E0A] to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
