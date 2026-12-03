import React, { useState, useEffect } from 'react';
import { X, Check, Search, Wine, MapPin, ArrowRight } from 'lucide-react';
import {
  DishItem,
  ALL_MENU_DISHES,
  TASTING_COURSES,
  formatPriceEgp,
} from '../data/menuData';
import { CATEGORY_ORDER, MenuCategoryId } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

interface ModalBackdropProps {
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}

const ModalBackdrop: React.FC<ModalBackdropProps> = ({
  onClose,
  children,
  maxWidth = 'max-w-lg',
}) => {
  const { t, dir } = useLanguage();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0907]/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${maxWidth} rounded-[22px] bg-[#17120E] border border-[#5B4227] shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden max-h-[90vh] flex flex-col text-start`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modals.closeAria}
          className="absolute top-4 end-4 z-20 w-9 h-9 rounded-full bg-[#211811]/90 border border-[#5B4227] text-[#F3EBDD] hover:border-[#C9A46B] hover:text-[#E5C992] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
};

/* ---------------- RESERVATION MODAL ---------------- */

interface ReservationModalProps {
  initialExperience?: 'alaCarte' | 'tasting';
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  initialExperience = 'alaCarte',
  onClose,
}) => {
  const { lang, t, isRtl } = useLanguage();
  const r = t.modals.reservation;

  const [partyIdx, setPartyIdx] = useState(0);
  const [date, setDate] = useState('2026-12-12');
  const [timeIdx, setTimeIdx] = useState(1);
  const [experienceKey, setExperienceKey] = useState<'alaCarte' | 'tasting'>(
    initialExperience
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const selectedGuests = r.partyOptions[partyIdx] ?? r.partyOptions[0];
  const selectedTime = r.seatingTimes[timeIdx] ?? r.seatingTimes[1];
  const selectedExperience = r.experiences[experienceKey];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError(r.nameError);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(r.emailError);
      return;
    }
    setError(null);
    setConfirmed(true);
  };

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-lg">
      <div className="p-6 sm:p-8 overflow-y-auto">
        {confirmed ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full gold-btn mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <p
              className={`text-[11px] uppercase text-[#C9A46B] ${
                isRtl ? 'tracking-[0.06em]' : 'tracking-[0.26em]'
              }`}
            >
              {r.confirmedEyebrow}
            </p>
            <h3 className="font-serif text-2xl text-[#F3EBDD]">
              {r.confirmedTitle}
            </h3>
            <p className="text-sm text-[#B9ADA0] leading-relaxed max-w-sm mx-auto">
              {r.confirmedText(
                selectedGuests,
                date,
                selectedTime,
                selectedExperience,
                name.trim()
              )}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium gold-btn cursor-pointer"
            >
              {r.returnBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <p
                className={`text-[11px] uppercase text-[#C9A46B] ${
                  isRtl ? 'tracking-[0.06em]' : 'tracking-[0.26em]'
                }`}
              >
                {r.eyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-[28px] text-[#F3EBDD] mt-1">
                {r.titlePrefix}{' '}
                <span className="italic text-[#E5C992]">{r.titleBrand}</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#B9ADA0] mb-1.5">
                  {r.partySizeLabel}
                </label>
                <select
                  value={partyIdx}
                  onChange={(e) => setPartyIdx(Number(e.target.value))}
                  className="w-full rounded-xl bg-[#211811] border border-[#5B4227] px-3.5 py-2.5 text-sm text-[#F3EBDD] focus:outline-none focus:border-[#C9A46B]"
                >
                  {r.partyOptions.map((opt, idx) => (
                    <option key={opt} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#B9ADA0] mb-1.5">
                  {r.dateLabel}
                </label>
                <input
                  type="date"
                  dir="ltr"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl bg-[#211811] border border-[#5B4227] px-3.5 py-2.5 text-sm text-[#F3EBDD] focus:outline-none focus:border-[#C9A46B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#B9ADA0] mb-1.5">
                {r.seatingLabel}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {r.seatingTimes.map((slot, idx) => (
                  <button
                    key={slot + lang}
                    type="button"
                    onClick={() => setTimeIdx(idx)}
                    className={`rounded-xl py-2 text-xs border transition-colors cursor-pointer ${
                      timeIdx === idx
                        ? 'border-[#E5C992] bg-[#C9A46B]/20 text-[#E5C992]'
                        : 'border-[#5B4227]/70 bg-[#211811]/70 text-[#B9ADA0] hover:text-[#F3EBDD]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#B9ADA0] mb-1.5">
                {r.experienceLabel}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {(['alaCarte', 'tasting'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setExperienceKey(key)}
                    className={`rounded-xl py-2.5 px-3 text-xs border transition-colors cursor-pointer ${
                      experienceKey === key
                        ? 'border-[#E5C992] bg-[#C9A46B]/20 text-[#E5C992]'
                        : 'border-[#5B4227]/70 bg-[#211811]/70 text-[#B9ADA0] hover:text-[#F3EBDD]'
                    }`}
                  >
                    {r.experiences[key]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder={r.namePlaceholder}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full rounded-xl bg-[#211811] border border-[#5B4227] px-3.5 py-2.5 text-sm text-[#F3EBDD] placeholder:text-[#B9ADA0]/60 focus:outline-none focus:border-[#C9A46B]"
              />
              <input
                type="email"
                dir="ltr"
                placeholder={r.emailPlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full rounded-xl bg-[#211811] border border-[#5B4227] px-3.5 py-2.5 text-sm text-[#F3EBDD] placeholder:text-[#B9ADA0]/60 focus:outline-none focus:border-[#C9A46B] text-start"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#E5C992]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium gold-btn cursor-pointer"
            >
              <span>{r.submitBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>
        )}
      </div>
    </ModalBackdrop>
  );
};

/* ---------------- DISH DETAIL MODAL ---------------- */

interface DishDetailModalProps {
  dish: DishItem;
  onClose: () => void;
  onReserve: () => void;
  onBrowseFullMenu: () => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  onClose,
  onReserve,
  onBrowseFullMenu,
}) => {
  const { lang, t, isRtl } = useLanguage();
  const d = t.modals.dishDetail;

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-xl">
      <div className="relative h-60 sm:h-72 bg-[#0B0907] shrink-0">
        <img
          src={dish.image}
          alt={dish.name[lang]}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17120E] via-[#17120E]/25 to-transparent" />
      </div>
      <div className="p-6 sm:p-7 -mt-6 relative z-10 space-y-4 overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p
              className={`text-[11px] uppercase text-[#C9A46B] ${
                isRtl ? 'tracking-[0.04em]' : 'tracking-[0.24em]'
              }`}
            >
              {t.categories[dish.category]}
            </p>
            <h3 className="font-serif text-2xl sm:text-[28px] text-[#F3EBDD] mt-0.5">
              {dish.name[lang]}
            </h3>
          </div>
          <span className="font-serif text-xl sm:text-2xl text-[#E5C992] shrink-0">
            {formatPriceEgp(dish.priceEgp, lang)}
          </span>
        </div>

        <p className="text-sm text-[#B9ADA0] leading-relaxed">
          {dish.description[lang]}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#5B4227]/50 text-xs">
          <div className="flex items-start gap-2 text-[#B9ADA0]">
            <MapPin className="w-4 h-4 text-[#C9A46B] shrink-0 mt-0.5" />
            <div>
              <span className="block text-[10px] text-[#C9A46B]/85 uppercase">
                {d.originLabel}
              </span>
              <span>{dish.origin[lang]}</span>
            </div>
          </div>
          <div className="flex items-start gap-2 text-[#B9ADA0]">
            <Wine className="w-4 h-4 text-[#C9A46B] shrink-0 mt-0.5" />
            <div>
              <span className="block text-[10px] text-[#C9A46B]/85 uppercase">
                {d.pairingLabel}
              </span>
              <span>{dish.pairing[lang]}</span>
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onReserve();
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-sm font-medium gold-btn cursor-pointer"
          >
            <span>{d.reserveForDish}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBrowseFullMenu();
            }}
            className="inline-flex items-center justify-center rounded-full py-3 px-5 text-xs font-medium text-[#F3EBDD] bg-[#211811] border border-[#5B4227] hover:border-[#C9A46B] transition-colors cursor-pointer"
          >
            {d.browseFullMenu}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ---------------- FULL MENU MODAL ---------------- */

interface FullMenuModalProps {
  onClose: () => void;
  onSelectDish: (dish: DishItem) => void;
  onReserveTasting: () => void;
}

export const FullMenuModal: React.FC<FullMenuModalProps> = ({
  onClose,
  onSelectDish,
  onReserveTasting,
}) => {
  const { lang, t, isRtl } = useLanguage();
  const fm = t.modals.fullMenu;
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategoryId>('all');

  const visibleDishes =
    activeCategory === 'all'
      ? ALL_MENU_DISHES
      : ALL_MENU_DISHES.filter((item) => item.category === activeCategory);

  const filterTabs: Array<'all' | MenuCategoryId> = ['all', ...CATEGORY_ORDER];

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-5xl">
      <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
        {/* Header */}
        <div className="pe-10">
          <p
            className={`text-[11px] uppercase text-[#C9A46B] ${
              isRtl ? 'tracking-[0.06em]' : 'tracking-[0.26em]'
            }`}
          >
            {fm.eyebrow}
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F3EBDD]">
              {fm.titlePrefix}{' '}
              <span className="italic text-[#E5C992]">{fm.titleHighlight}</span>
            </h3>
            <span className="text-xs text-[#B9ADA0]">
              {fm.dishesCountLabel(visibleDishes.length)}
            </span>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap items-center gap-2 pb-1"
        >
          {filterTabs.map((catId) => {
            const active = activeCategory === catId;
            return (
              <button
                key={catId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(catId)}
                className={`rounded-full px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#E5C992] bg-[#C9A46B]/20 text-[#E5C992]'
                    : 'border-[#5B4227]/70 bg-[#211811]/65 text-[#B9ADA0] hover:text-[#F3EBDD] hover:border-[#C9A46B]/60'
                }`}
              >
                {t.categories[catId]}
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleDishes.map((item) => (
            <article
              key={item.id}
              onClick={() => {
                onClose();
                onSelectDish(item);
              }}
              className="group rounded-[18px] bg-[#211811]/70 border border-[#5B4227]/65 hover:border-[#C9A46B]/85 overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0907]">
                <img
                  src={item.image}
                  alt={item.name[lang]}
                  className="w-full h-full object-cover scale-[1.08] transition-transform duration-500 group-hover:scale-[1.15]"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 48%, transparent 50%, rgba(11,9,7,0.58) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1D150F] via-[#1D150F]/55 to-transparent" />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] uppercase text-[#C9A46B]">
                      {t.categories[item.category]}
                    </span>
                    <span className="font-serif text-sm text-[#E5C992] font-medium shrink-0">
                      {formatPriceEgp(item.priceEgp, lang)}
                    </span>
                  </div>
                  <h4 className="font-serif text-[17px] text-[#F3EBDD] leading-snug group-hover:text-[#E5C992] transition-colors">
                    {item.name[lang]}
                  </h4>
                  <p className="text-xs text-[#B9ADA0] mt-1.5 leading-relaxed line-clamp-2">
                    {item.description[lang]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#5B4227]/40">
                  <span className="text-[11px] text-[#E5C992]/90">
                    {fm.viewDish}
                  </span>
                  <span className="w-7 h-7 rounded-full gold-btn flex items-center justify-center shrink-0">
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tasting Courses Preview */}
        <div className="rounded-2xl bg-[#0B0907]/75 border border-[#5B4227]/75 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h4 className="font-serif italic text-xl sm:text-2xl text-[#E5C992]">
                {fm.tastingHeading}
              </h4>
              <p className="text-xs text-[#B9ADA0] mt-0.5">
                {fm.tastingPriceNote}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReserveTasting();
              }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium gold-btn cursor-pointer"
            >
              <span>{fm.bookTasting}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TASTING_COURSES.map((c) => (
              <div key={c.course.en} className="border-s border-[#5B4227] ps-3">
                <div className="text-[10px] uppercase text-[#C9A46B]">
                  {c.course[lang]}
                </div>
                <div className="font-serif text-sm text-[#F3EBDD]">
                  {c.title[lang]}
                </div>
                <div className="text-[11px] text-[#B9ADA0]">{c.note[lang]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ---------------- SEARCH MODAL ---------------- */

interface SearchModalProps {
  onClose: () => void;
  onSelectDish: (dish: DishItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  onClose,
  onSelectDish,
}) => {
  const { lang, t } = useLanguage();
  const s = t.modals.search;
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();
  const filtered = ALL_MENU_DISHES.filter((d) => {
    if (!trimmed) return true;
    const catEn = t.categories[d.category].toLowerCase();
    return (
      d.name.en.toLowerCase().includes(trimmed) ||
      d.name.ar.toLowerCase().includes(trimmed) ||
      d.subtitle.en.toLowerCase().includes(trimmed) ||
      d.subtitle.ar.toLowerCase().includes(trimmed) ||
      d.description.en.toLowerCase().includes(trimmed) ||
      d.description.ar.toLowerCase().includes(trimmed) ||
      catEn.includes(trimmed)
    );
  });

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-lg">
      <div className="p-6 space-y-4 overflow-y-auto">
        <div className="flex items-center gap-3 rounded-xl bg-[#211811] border border-[#5B4227] px-3.5 py-2.5 pe-12">
          <Search className="w-4 h-4 text-[#C9A46B] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={s.placeholder}
            className="w-full bg-transparent text-sm text-[#F3EBDD] placeholder:text-[#B9ADA0]/65 focus:outline-none"
          />
        </div>

        <p className="text-[11px] text-[#B9ADA0]/80">{s.hint}</p>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {filtered.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectDish(dish);
              }}
              className="w-full text-start rounded-xl p-3 bg-[#211811]/55 hover:bg-[#211811] border border-transparent hover:border-[#5B4227] transition-colors flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[10px] uppercase text-[#C9A46B]">
                  {t.categories[dish.category]}
                </div>
                <div className="font-serif text-base text-[#F3EBDD] truncate">
                  {dish.name[lang]}
                </div>
                <div className="text-xs text-[#B9ADA0] truncate">
                  {dish.subtitle[lang]}
                </div>
              </div>
              <span className="font-serif text-sm text-[#E5C992] shrink-0">
                {formatPriceEgp(dish.priceEgp, lang)}
              </span>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-sm text-[#B9ADA0] py-6">
              {s.empty(query)}
            </p>
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ---------------- STORY FILM MODAL ---------------- */

interface StoryVideoModalProps {
  onClose: () => void;
  onOpenReservation: () => void;
}

export const StoryVideoModal: React.FC<StoryVideoModalProps> = ({
  onClose,
  onOpenReservation,
}) => {
  const { t, isRtl } = useLanguage();
  const sv = t.modals.storyVideo;

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-2xl">
      <div className="relative aspect-video bg-[#0B0907]">
        <img
          src="/images/story-interior.jpg"
          alt={t.story.interiorAlt}
          className="w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17120E] via-[#0B0907]/35 to-transparent" />
        <div className="absolute bottom-6 start-6 end-6">
          <p
            className={`text-[11px] uppercase text-[#E5C992] ${
              isRtl ? 'tracking-[0.06em]' : 'tracking-[0.26em]'
            }`}
          >
            {sv.eyebrow}
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#F3EBDD] mt-1">
            {sv.title}
          </h3>
        </div>
      </div>
      <div className="p-6 sm:p-7 space-y-4">
        <p className="text-sm text-[#B9ADA0] leading-relaxed">{sv.body}</p>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenReservation();
          }}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium gold-btn cursor-pointer"
        >
          <span>{sv.cta}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </button>
      </div>
    </ModalBackdrop>
  );
};
