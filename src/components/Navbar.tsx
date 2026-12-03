import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, Menu, X } from 'lucide-react';
import { OceaniqueLogo } from './OceaniqueLogo';
import { useLanguage } from '../i18n/LanguageContext';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenReservation,
  onOpenSearch,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: '#home', active: true },
    { label: t.nav.menu, href: '#signature-menu', active: false },
    { label: t.nav.ourStory, href: '#our-story', active: false },
    { label: t.nav.events, href: '#tasting-menu', active: false },
    { label: t.nav.gallery, href: '#our-story', active: false },
    { label: t.nav.contact, href: '#contact', active: false },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0907]/90 backdrop-blur-md border-b border-[#5B4227]/45'
          : 'bg-gradient-to-b from-[#0B0907]/90 via-[#0B0907]/55 to-transparent'
      }`}
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#home" aria-label={t.brand.homeAria} className="shrink-0">
          <OceaniqueLogo />
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href + item.label}
              href={item.href}
              className={`relative py-1.5 text-[13px] tracking-[0.02em] transition-colors ${
                item.active
                  ? 'text-[#F3EBDD] font-medium'
                  : 'text-[#B9ADA0] hover:text-[#F3EBDD]'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#E5C992] to-[#C9A46B] rounded-full" />
              )}
            </a>
          ))}
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Compact Luxury Language Toggle */}
          <div
            role="group"
            aria-label={t.nav.langSwitchAria}
            className="inline-flex items-center rounded-full border border-[#5B4227]/80 bg-[#17120E]/85 p-0.5 text-[11px] sm:text-[11.5px]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 sm:px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#C9A46B]/25 text-[#E5C992] font-medium'
                  : 'text-[#B9ADA0] hover:text-[#F3EBDD]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-2 sm:px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'ar'
                  ? 'bg-[#C9A46B]/25 text-[#E5C992] font-medium'
                  : 'text-[#B9ADA0] hover:text-[#F3EBDD]'
              }`}
            >
              العربية
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t.nav.searchAria}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#F3EBDD]/85 hover:text-[#E5C992] hover:bg-[#211811]/70 transition-colors cursor-pointer"
          >
            <Search className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium gold-btn cursor-pointer"
          >
            <span>{t.nav.reserve}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeNavAria : t.nav.openNavAria}
            className="lg:hidden w-10 h-10 rounded-full border border-[#5B4227]/70 bg-[#17120E]/80 flex items-center justify-center text-[#F3EBDD] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B0907]/95 backdrop-blur-xl border-b border-[#5B4227]/60 px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm py-1 ${
                  item.active ? 'text-[#E5C992] font-medium' : 'text-[#B9ADA0]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenReservation();
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium gold-btn cursor-pointer"
          >
            <span>{t.nav.reserve}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      )}
    </header>
  );
};
