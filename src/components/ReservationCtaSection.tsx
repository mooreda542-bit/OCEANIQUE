import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface ReservationCtaSectionProps {
  onOpenReservation: () => void;
}

export const ReservationCtaSection: React.FC<ReservationCtaSectionProps> = ({
  onOpenReservation,
}) => {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative py-10 sm:py-14">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="relative rounded-[22px] border border-[#5B4227]/80 bg-gradient-to-b from-[#17120E] via-[#140F0B] to-[#0E0B08] px-6 py-11 sm:px-12 sm:py-14 text-center overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          {/* Subtle Warm Radial Glow */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-52 rounded-full bg-[#C9A46B]/14 blur-3xl"
            aria-hidden="true"
          />

          <p
            className={`relative text-[11px] uppercase text-[#C9A46B] font-medium ${
              isRtl ? 'tracking-[0.06em]' : 'tracking-[0.28em]'
            }`}
          >
            {t.reservationCta.eyebrow}
          </p>

          <h2
            className={`relative mt-3 font-serif text-[#F3EBDD] font-normal max-w-xl mx-auto ${
              isRtl
                ? 'text-[30px] sm:text-[40px] leading-[1.28]'
                : 'text-[32px] sm:text-[42px] leading-[1.12]'
            }`}
          >
            {t.reservationCta.titlePrefix}{' '}
            <span className="italic text-[#E5C992]">
              {t.reservationCta.titleHighlight}
            </span>
          </h2>

          <p className="relative mt-4 text-[14px] sm:text-[15px] leading-[1.7] text-[#B9ADA0] max-w-lg mx-auto">
            {t.reservationCta.description}
          </p>

          <div className="relative mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[13.5px] font-medium gold-btn cursor-pointer"
            >
              <span>{t.reservationCta.reserveBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-[13.5px] font-medium text-[#F3EBDD] bg-[#17120E]/90 border border-[#5B4227] hover:border-[#C9A46B] hover:bg-[#211811] transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#E5C992]" strokeWidth={1.6} />
              <span>{t.reservationCta.privateBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
