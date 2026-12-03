import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Share2 } from 'lucide-react';
import { OceaniqueLogo } from './OceaniqueLogo';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onOpenReservation: () => void;
  onOpenFullMenu: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenReservation,
  onOpenFullMenu,
}) => {
  const { t, isRtl } = useLanguage();

  return (
    <footer
      id="contact"
      className="relative border-t border-[#5B4227]/60 bg-[#0B0907] pt-14 pb-10"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#5B4227]/40 text-start">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <OceaniqueLogo size="md" />
            <p className="text-[13.5px] leading-[1.75] text-[#B9ADA0] max-w-xs">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#home"
                aria-label="OCEANIQUE on Instagram"
                className="w-9 h-9 rounded-full border border-[#5B4227]/75 bg-[#17120E] flex items-center justify-center text-[#B9ADA0] hover:text-[#E5C992] hover:border-[#C9A46B] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href="#home"
                aria-label="OCEANIQUE on Facebook"
                className="w-9 h-9 rounded-full border border-[#5B4227]/75 bg-[#17120E] flex items-center justify-center text-[#B9ADA0] hover:text-[#E5C992] hover:border-[#C9A46B] transition-colors"
              >
                <Facebook className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href="#home"
                aria-label="Share OCEANIQUE"
                className="w-9 h-9 rounded-full border border-[#5B4227]/75 bg-[#17120E] flex items-center justify-center text-[#B9ADA0] hover:text-[#E5C992] hover:border-[#C9A46B] transition-colors"
              >
                <Share2 className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3
              className={`text-[11px] uppercase text-[#C9A46B] font-medium ${
                isRtl ? 'tracking-[0.04em]' : 'tracking-[0.24em]'
              }`}
            >
              {t.footer.navHeading}
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#B9ADA0]">
              <li>
                <a href="#home" className="hover:text-[#F3EBDD] transition-colors">
                  {t.footer.navLinks.home}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenFullMenu}
                  className="hover:text-[#F3EBDD] transition-colors cursor-pointer"
                >
                  {t.footer.navLinks.signatureMenu}
                </button>
              </li>
              <li>
                <a href="#our-story" className="hover:text-[#F3EBDD] transition-colors">
                  {t.footer.navLinks.ourStory}
                </a>
              </li>
              <li>
                <a href="#tasting-menu" className="hover:text-[#F3EBDD] transition-colors">
                  {t.footer.navLinks.chefsTasting}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="hover:text-[#F3EBDD] transition-colors cursor-pointer"
                >
                  {t.footer.navLinks.reservations}
                </button>
              </li>
            </ul>
          </div>

          {/* Hours Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3
              className={`text-[11px] uppercase text-[#C9A46B] font-medium ${
                isRtl ? 'tracking-[0.04em]' : 'tracking-[0.24em]'
              }`}
            >
              {t.footer.hoursHeading}
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#B9ADA0]">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C9A46B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <div className="text-[#F3EBDD]">{t.footer.tueThu}</div>
                  <div className="text-xs text-[#B9ADA0]">{t.footer.tueThuTime}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C9A46B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <div className="text-[#F3EBDD]">{t.footer.friSun}</div>
                  <div className="text-xs text-[#B9ADA0]">{t.footer.friSunTime}</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3
              className={`text-[11px] uppercase text-[#C9A46B] font-medium ${
                isRtl ? 'tracking-[0.04em]' : 'tracking-[0.24em]'
              }`}
            >
              {t.footer.contactHeading}
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#B9ADA0]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A46B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span>{t.footer.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A46B] shrink-0" strokeWidth={1.6} />
                <span dir="ltr">{t.footer.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A46B] shrink-0" strokeWidth={1.6} />
                <span dir="ltr">{t.footer.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#B9ADA0]/80">
          <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
          <p
            className={`uppercase text-[10.5px] text-[#C9A46B]/85 ${
              isRtl ? 'tracking-[0.04em]' : 'tracking-wider'
            }`}
          >
            {t.footer.badge}
          </p>
        </div>
      </div>
    </footer>
  );
};
