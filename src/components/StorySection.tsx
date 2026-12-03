import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface StorySectionProps {
  onOpenStoryVideo: () => void;
  onOpenFullMenu: () => void;
}

export const StorySection: React.FC<StorySectionProps> = ({
  onOpenStoryVideo,
  onOpenFullMenu,
}) => {
  const { t, isRtl } = useLanguage();

  return (
    <section id="our-story" className="relative py-8 sm:py-12 overflow-hidden">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Start Column: Fine-Dining Interior Photography with Play Button */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[20px] overflow-hidden border border-[#5B4227]/75 bg-[#17120E] aspect-[16/10] shadow-[0_20px_50px_rgba(0,0,0,0.65)] group">
              <img
                src="/images/story-interior.jpg"
                alt={t.story.interiorAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/65 via-transparent to-transparent" />

              {/* Bottom-start circular gold play button */}
              <button
                type="button"
                onClick={onOpenStoryVideo}
                aria-label={t.story.playAria}
                className="absolute start-5 bottom-5 w-11 h-11 rounded-full gold-btn flex items-center justify-center cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current ms-0.5 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* End Column: Editorial Text + Blended Executive Chef Portrait */}
          <div className="lg:col-span-6 relative flex flex-col justify-center min-h-[300px] sm:min-h-[330px]">
            {/* Executive Chef Chiaroscuro Portrait on the Outer Edge */}
            <div className="hidden md:block absolute end-0 top-1/2 -translate-y-1/2 w-[235px] lg:w-[255px] xl:w-[270px] h-[320px] pointer-events-none select-none overflow-hidden">
              <img
                src="/images/story-chef.jpg"
                alt={t.story.chefAlt}
                className={`w-full h-full object-cover object-top ${
                  isRtl ? '' : '-scale-x-100'
                }`}
                style={{
                  maskImage: isRtl
                    ? 'radial-gradient(ellipse 76% 80% at 42% 46%, black 34%, transparent 88%)'
                    : 'radial-gradient(ellipse 76% 80% at 58% 46%, black 34%, transparent 88%)',
                  WebkitMaskImage: isRtl
                    ? 'radial-gradient(ellipse 76% 80% at 42% 46%, black 34%, transparent 88%)'
                    : 'radial-gradient(ellipse 76% 80% at 58% 46%, black 34%, transparent 88%)',
                }}
              />
              {/* Seamless Inner & Bottom Blend into #0B0907 */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: isRtl
                    ? 'linear-gradient(270deg, #0B0907 0%, rgba(11,9,7,0.4) 22%, transparent 48%), linear-gradient(0deg, #0B0907 0%, transparent 24%)'
                    : 'linear-gradient(90deg, #0B0907 0%, rgba(11,9,7,0.4) 22%, transparent 48%), linear-gradient(0deg, #0B0907 0%, transparent 24%)',
                }}
              />
              {/* Chef Signature Overlay */}
              <div className="absolute end-3 bottom-1 text-end">
                <svg
                  width="110"
                  height="34"
                  viewBox="0 0 120 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="ms-auto mb-0.5 text-[#F3EBDD]/90"
                  aria-hidden="true"
                >
                  <path
                    d="M8 26C18 14 28 6 32 10C35 13 24 25 28 27C33 29 45 14 49 17C52 20 46 26 51 26C56 26 67 11 72 14C76 17 69 24 75 24C82 24 94 17 110 19"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="text-[12px] italic text-[#F3EBDD] font-serif leading-tight">
                  {t.story.chefName}
                </div>
                <div className="text-[10px] text-[#B9ADA0] tracking-wider">
                  {t.story.chefTitle}
                </div>
              </div>
            </div>

            {/* Editorial Copy */}
            <div className="relative z-10 max-w-[355px] md:max-w-[375px] text-start">
              <div className="flex items-center gap-4 mb-3">
                <span
                  className={`text-[11px] uppercase text-[#C9A46B] font-medium shrink-0 ${
                    isRtl ? 'tracking-[0.06em]' : 'tracking-[0.26em]'
                  }`}
                >
                  {t.story.eyebrow}
                </span>
                <span className="h-px flex-1 ltr:bg-gradient-to-r rtl:bg-gradient-to-l from-[#5B4227] to-transparent" />
              </div>

              <h2
                className={`font-serif text-[#F3EBDD] font-normal ${
                  isRtl
                    ? 'text-[28px] sm:text-[34px] leading-[1.3]'
                    : 'text-[30px] sm:text-[35px] leading-[1.13]'
                }`}
              >
                {t.story.titleLine1}
                <span className="block italic text-[#E5C992]">
                  {t.story.titleLine2}
                </span>
              </h2>

              <p className="mt-4 text-[14px] leading-[1.75] text-[#B9ADA0]">
                {t.story.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenFullMenu}
                  className="inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-medium text-[#F3EBDD] bg-[#17120E]/85 border border-[#C9A46B]/70 hover:bg-[#211811] hover:border-[#E5C992] transition-colors cursor-pointer"
                >
                  <span>{t.story.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E5C992] rtl:rotate-180" />
                </button>
              </div>
            </div>

            {/* Mobile / Small-Tablet Chef Attribution */}
            <div className="md:hidden mt-6 flex items-center gap-4 pt-4 border-t border-[#5B4227]/45">
              <img
                src="/images/story-chef.jpg"
                alt={t.story.chefName}
                className="w-14 h-14 rounded-full object-cover object-top border border-[#5B4227]"
              />
              <div className="text-start">
                <div className="text-sm italic text-[#F3EBDD] font-serif">
                  {t.story.chefName}
                </div>
                <div className="text-xs text-[#B9ADA0]">{t.story.chefTitle}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Golden Sweep Line */}
      <div
        className="pointer-events-none mt-10 sm:mt-14 max-w-[1440px] mx-auto overflow-hidden"
        aria-hidden="true"
      >
        <svg className="w-full h-10 opacity-75" viewBox="0 0 1440 48" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="goldArc2" x1="0" y1="24" x2="1440" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0B0907" stopOpacity="0" />
              <stop offset="30%" stopColor="#5B4227" stopOpacity="0.6" />
              <stop offset="55%" stopColor="#E5C992" stopOpacity="0.85" />
              <stop offset="85%" stopColor="#C9A46B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0B0907" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 36C450 28 960 6 1440 24" stroke="url(#goldArc2)" strokeWidth="1.2" />
        </svg>
      </div>
    </section>
  );
};
