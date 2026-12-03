import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DishItem, SIGNATURE_DISHES } from '../data/menuData';
import { useLanguage } from '../i18n/LanguageContext';

interface SignatureMenuSectionProps {
  onSelectDish: (dish: DishItem) => void;
  onOpenFullMenu: () => void;
}

export const SignatureMenuSection: React.FC<SignatureMenuSectionProps> = ({
  onSelectDish,
  onOpenFullMenu,
}) => {
  const { lang, t, isRtl } = useLanguage();

  return (
    <section id="signature-menu" className="relative py-8 sm:py-12">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        {/* Section Header Matching Reference */}
        <div className="flex items-center gap-4 sm:gap-6 mb-7 sm:mb-9">
          <h2
            className={`font-serif uppercase text-[20px] sm:text-[25px] text-[#F3EBDD] shrink-0 ${
              isRtl ? 'tracking-normal' : 'tracking-[0.12em]'
            }`}
          >
            {t.signatureMenu.title}
          </h2>
          <div className="h-px flex-1 ltr:bg-gradient-to-r rtl:bg-gradient-to-l from-[#5B4227] via-[#C9A46B]/45 to-transparent" />
          <button
            type="button"
            onClick={onOpenFullMenu}
            className="inline-flex items-center gap-2 text-[12.5px] sm:text-[13px] text-[#F3EBDD] hover:text-[#E5C992] transition-colors shrink-0 cursor-pointer"
          >
            <span>{t.signatureMenu.viewAll}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E5C992] rtl:rotate-180" />
          </button>
        </div>

        {/* 4-Card Signature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SIGNATURE_DISHES.map((dish) => (
            <article
              key={dish.id}
              onClick={() => onSelectDish(dish)}
              className="group dark-card rounded-[18px] border border-[#5B4227]/75 hover:border-[#C9A46B]/85 overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              {/* Dish Photography */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0907]">
                <img
                  src={dish.image}
                  alt={dish.name[lang]}
                  className="w-full h-full object-cover scale-[1.12] transition-transform duration-500 group-hover:scale-[1.18]"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 48%, transparent 52%, rgba(11,9,7,0.58) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#17120E] via-[#17120E]/55 to-transparent" />
              </div>

              {/* Dish Title, Subtitle & Circular Gold Action */}
              <div className="px-4 pb-4 pt-1 flex items-end justify-between gap-3 text-start">
                <div className="min-w-0">
                  <h3 className="font-serif text-[16px] xl:text-[17px] text-[#F3EBDD] leading-snug group-hover:text-[#E5C992] transition-colors">
                    {dish.name[lang]}
                  </h3>
                  <p className="text-[11.5px] text-[#B9ADA0] mt-0.5 truncate">
                    {dish.subtitle[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`${t.signatureMenu.dishAriaPrefix} ${dish.name[lang]}`}
                  className="w-8 h-8 rounded-full gold-btn flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={2.1} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
