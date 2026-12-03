import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureStrip } from './components/FeatureStrip';
import { StorySection } from './components/StorySection';
import { SignatureMenuSection } from './components/SignatureMenuSection';
import { TastingBanner } from './components/TastingBanner';
import { ReservationCtaSection } from './components/ReservationCtaSection';
import { Footer } from './components/Footer';
import {
  ReservationModal,
  DishDetailModal,
  FullMenuModal,
  SearchModal,
  StoryVideoModal,
} from './components/Modals';
import { DishItem } from './data/menuData';

export function App() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationExp, setReservationExp] = useState<'alaCarte' | 'tasting'>(
    'alaCarte'
  );
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const openReservation = (exp: 'alaCarte' | 'tasting' = 'alaCarte') => {
    setReservationExp(exp);
    setReservationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0907] text-[#F3EBDD]">
      <Navbar
        onOpenReservation={() => openReservation('alaCarte')}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        <HeroSection
          onOpenReservation={() => openReservation('alaCarte')}
          onOpenStoryVideo={() => setStoryOpen(true)}
        />

        <FeatureStrip />

        <StorySection
          onOpenStoryVideo={() => setStoryOpen(true)}
          onOpenFullMenu={() => setFullMenuOpen(true)}
        />

        <SignatureMenuSection
          onSelectDish={(dish) => setSelectedDish(dish)}
          onOpenFullMenu={() => setFullMenuOpen(true)}
        />

        <TastingBanner
          onBookTasting={() => openReservation('tasting')}
        />

        <ReservationCtaSection
          onOpenReservation={() => openReservation('alaCarte')}
        />
      </main>

      <Footer
        onOpenReservation={() => openReservation('alaCarte')}
        onOpenFullMenu={() => setFullMenuOpen(true)}
      />

      {reservationOpen && (
        <ReservationModal
          initialExperience={reservationExp}
          onClose={() => setReservationOpen(false)}
        />
      )}

      {selectedDish && (
        <DishDetailModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onReserve={() => openReservation('alaCarte')}
          onBrowseFullMenu={() => setFullMenuOpen(true)}
        />
      )}

      {fullMenuOpen && (
        <FullMenuModal
          onClose={() => setFullMenuOpen(false)}
          onSelectDish={(dish) => setSelectedDish(dish)}
          onReserveTasting={() => openReservation('tasting')}
        />
      )}

      {searchOpen && (
        <SearchModal
          onClose={() => setSearchOpen(false)}
          onSelectDish={(dish) => setSelectedDish(dish)}
        />
      )}

      {storyOpen && (
        <StoryVideoModal
          onClose={() => setStoryOpen(false)}
          onOpenReservation={() => openReservation('alaCarte')}
        />
      )}
    </div>
  );
}

export default App;
