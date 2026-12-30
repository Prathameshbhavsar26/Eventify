import { motion } from 'motion/react';
import React from 'react';
import { AVAILABLE_CITIES, GALLERY_MOMENTS } from '../data/events';
import { SmartImage } from './SmartImage';

interface HeroSearchProps {
  searchQuery: string;
  selectedCity: string;
  selectedDateFilter: string;
  onSearchQueryChange: (val: string) => void;
  onCityChange: (val: string) => void;
  onDateFilterChange: (val: string) => void;
  onSubmitSearch: () => void;
  onQuickChipClick: (chip: string) => void;
  onSelectEventById: (eventId: string) => void;
}

const TRENDING_CHIPS = [
  'Music Festivals',
  'AI Summits',
  'Food Markets',
  'Free Today',
  'Startup Pitch',
];

const HERO_STRIP_ROTATIONS = [-4, -1.5, 0, 1.5, 4];
const HERO_STRIP_OFFSETS = [16, 4, -6, 4, 16];

export const HeroSearch: React.FC<HeroSearchProps> = ({
  searchQuery,
  selectedCity,
  selectedDateFilter,
  onSearchQueryChange,
  onCityChange,
  onDateFilterChange,
  onSubmitSearch,
  onQuickChipClick,
  onSelectEventById,
}) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitSearch();
  };

  const heroPhotos = [
    GALLERY_MOMENTS[0], // Rooftop Jazz
    GALLERY_MOMENTS[2], // Candlelit Supper Club
    GALLERY_MOMENTS[3], // Open-Air Indie Cinema
    GALLERY_MOMENTS[1], // Light Gallery
    GALLERY_MOMENTS[4], // Ceramics Studio
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface via-surface-container-low/70 to-surface pt-10 pb-12 sm:pt-14 sm:pb-16">
      {/* Animated Floating Ambient Auras */}
      <div className="pointer-events-none absolute -top-24 left-1/5 w-[420px] h-[420px] bg-primary/12 dark:bg-primary/22 blur-3xl rounded-full animate-float-slow" />
      <div className="pointer-events-none absolute top-20 right-1/5 w-[380px] h-[380px] bg-secondary/10 dark:bg-secondary/18 blur-3xl rounded-full animate-float-delayed" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-[280px] bg-tertiary/8 dark:bg-tertiary/14 blur-3xl rounded-full animate-float-slow" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed text-primary dark:text-[#d8c8ff] text-xs font-semibold mb-5"
        >
          <span className="material-symbols-outlined text-sm">auto_awesome</span>
          <span>Live Experiences &amp; Curated Gatherings</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.08] font-extrabold tracking-tight text-on-surface [text-wrap:balance] mb-4"
        >
          Discover Events.{' '}
          <span className="bg-gradient-to-r from-primary via-secondary to-tertiary dark:from-[#b59bff] dark:via-[#ff77b7] dark:to-[#ffb68e] bg-clip-text text-transparent animate-gradient-flow">
            Create Memories.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Explore concerts, rooftop jazz nights, candlelit supper clubs, AI summits,
          and hands-on workshops curated for curious minds in your city.
        </motion.p>

        {/* Omnisearch Bar */}
        <motion.form
          onSubmit={handleFormSubmit}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="bg-surface-container-lowest dark:border dark:border-outline-variant/25 rounded-2xl sm:rounded-full p-2 sm:pl-5 shadow-[0_14px_35px_-12px_rgba(88,3,221,0.18)] dark:shadow-[0_14px_35px_-12px_rgba(0,0,0,0.65)] grid grid-cols-1 sm:grid-cols-12 gap-2 items-center max-w-4xl mx-auto"
        >
          <div className="sm:col-span-5 flex items-center gap-2.5 px-3 py-2 sm:py-1">
            <span className="material-symbols-outlined text-primary dark:text-[#c4b0ff] text-xl shrink-0">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search jazz, ceramics, tech talks, venues..."
              aria-label="Search events"
              className="w-full bg-transparent text-sm text-on-surface placeholder:text-outline focus:outline-none"
            />
          </div>

          <div className="sm:col-span-3 flex items-center gap-2 px-3 py-2 sm:py-1 sm:border-l border-outline-variant/40">
            <span className="material-symbols-outlined text-secondary dark:text-[#ff8cc0] text-lg shrink-0">
              location_on
            </span>
            <select
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              aria-label="Filter by city"
              className="w-full bg-transparent text-sm font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              {AVAILABLE_CITIES.map((city) => (
                <option
                  key={city}
                  value={city}
                  className="bg-surface-container-lowest text-on-surface"
                >
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 flex items-center gap-2 px-3 py-2 sm:py-1 sm:border-l border-outline-variant/40">
            <span className="material-symbols-outlined text-tertiary dark:text-[#ffb68e] text-lg shrink-0">
              calendar_today
            </span>
            <select
              value={selectedDateFilter}
              onChange={(e) => onDateFilterChange(e.target.value)}
              aria-label="Filter by date"
              className="w-full bg-transparent text-sm font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="Anytime" className="bg-surface-container-lowest text-on-surface">
                Anytime
              </option>
              <option value="This Weekend" className="bg-surface-container-lowest text-on-surface">
                Weekend
              </option>
              <option value="Free" className="bg-surface-container-lowest text-on-surface">
                Free Only
              </option>
            </select>
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl sm:rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-95 transition-opacity shadow-md shadow-primary/25 cursor-pointer whitespace-nowrap"
            >
              Find Events
            </motion.button>
          </div>
        </motion.form>

        {/* Trending Filter Chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="text-xs font-medium text-on-surface-variant mr-1">
            Trending:
          </span>
          {TRENDING_CHIPS.map((chip) => (
            <motion.button
              key={chip}
              type="button"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onQuickChipClick(chip)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-surface-container-lowest hover:bg-primary-fixed text-on-surface-variant hover:text-primary dark:hover:text-[#d8c8ff] border border-outline-variant/40 dark:border-outline-variant/25 transition-colors cursor-pointer"
            >
              {chip}
            </motion.button>
          ))}
        </motion.div>

        {/* Animated Fanned Event Photography Strip */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
          {heroPhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => onSelectEventById(photo.eventId)}
              initial={{
                opacity: 0,
                y: 34,
                rotate: HERO_STRIP_ROTATIONS[idx] * 1.4,
              }}
              animate={{
                opacity: 1,
                y: HERO_STRIP_OFFSETS[idx],
                rotate: HERO_STRIP_ROTATIONS[idx],
              }}
              transition={{
                duration: 0.7,
                delay: 0.32 + idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -12,
                rotate: 0,
                scale: 1.05,
                zIndex: 20,
                transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
              }}
              className={`group relative overflow-hidden rounded-2xl bg-[#24232d] shadow-lg hover:shadow-2xl cursor-pointer text-left dark:border dark:border-white/10 ${
                idx === 2
                  ? 'col-span-2 sm:col-span-1 h-44 sm:h-52'
                  : idx === 4
                  ? 'hidden lg:block h-40 sm:h-44'
                  : 'h-36 sm:h-44'
              }`}
            >
              <SmartImage
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-[10px] font-medium text-white/80">
                  {photo.category} · {photo.city}
                </p>
                <p className="font-display text-xs font-bold leading-snug line-clamp-1 mt-0.5">
                  {photo.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
