import { AnimatePresence, motion } from 'motion/react';
import React from 'react';
import { EventCategoryId, EventItem } from '../types/event';
import { SmartImage } from './SmartImage';

export type FeaturedTab = 'trending' | 'weekend' | 'free' | 'all';

interface FeaturedEventsProps {
  events: EventItem[];
  activeTab: FeaturedTab;
  selectedCategory: EventCategoryId;
  favorites: string[];
  onTabChange: (tab: FeaturedTab) => void;
  onClearCategory: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectEvent: (event: EventItem) => void;
  onOpenExploreAll: () => void;
}

const TABS: { id: FeaturedTab; label: string }[] = [
  { id: 'trending', label: 'Trending Now' },
  { id: 'weekend', label: 'This Weekend' },
  { id: 'free', label: 'Free Events' },
  { id: 'all', label: 'All Events' },
];

export const FeaturedEvents: React.FC<FeaturedEventsProps> = ({
  events,
  activeTab,
  selectedCategory,
  favorites,
  onTabChange,
  onClearCategory,
  onToggleFavorite,
  onSelectEvent,
  onOpenExploreAll,
}) => {
  const badgeClasses = (color: EventItem['badgeColor']) => {
    if (color === 'secondary') {
      return 'bg-secondary-fixed text-secondary dark:text-[#ffb0d0]';
    }
    if (color === 'tertiary') {
      return 'bg-tertiary-fixed text-tertiary dark:text-[#ffc6a5]';
    }
    return 'bg-primary-fixed text-primary dark:text-[#d8c8ff]';
  };

  return (
    <section id="explore" className="w-full py-10 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7"
        >
          <div>
            <span className="text-[11px] leading-4 uppercase tracking-wider text-secondary dark:text-[#ff8cc0] font-bold">
              Handpicked For You
            </span>
            <div className="flex flex-wrap items-center gap-3 mt-0.5">
              <h2 className="font-display text-2xl sm:text-[28px] sm:leading-9 font-bold text-on-surface tracking-tight">
                Featured Experiences
              </h2>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={onClearCategory}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-primary-fixed text-primary dark:text-[#d8c8ff] cursor-pointer"
                >
                  <span className="capitalize">{selectedCategory}</span>
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>
          </div>

          {/* Sliding layoutId Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-container-low dark:border dark:border-outline-variant/25">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="featured-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-primary shadow-sm shadow-primary/25"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {events.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl bg-surface-container-lowest dark:border dark:border-outline-variant/25 p-10 text-center"
          >
            <span className="material-symbols-outlined text-4xl text-outline mb-2">
              event_busy
            </span>
            <h3 className="font-display text-lg font-bold text-on-surface">
              No matching events found
            </h3>
            <p className="text-sm text-on-surface-variant mt-1 mb-5">
              Try clearing your filters or browsing the full Eventify directory.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearCategory();
                onTabChange('all');
              }}
              className="px-5 py-2.5 rounded-full text-xs font-semibold bg-primary text-white cursor-pointer"
            >
              Show All Events
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {events.slice(0, 8).map((evt, idx) => {
                const isFav = favorites.includes(evt.id);
                return (
                  <motion.article
                    key={evt.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{
                      duration: 0.38,
                      delay: (idx % 4) * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -6 }}
                    onClick={() => onSelectEvent(evt)}
                    className="group rounded-2xl overflow-hidden bg-surface-container-lowest dark:border dark:border-outline-variant/25 shadow-[0_8px_24px_-10px_rgba(26,27,32,0.08)] dark:shadow-none hover:shadow-xl transition-shadow cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden bg-surface-container">
                        <SmartImage
                          src={evt.image}
                          alt={evt.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider ${badgeClasses(
                            evt.badgeColor
                          )}`}
                        >
                          {evt.badgeText}
                        </span>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.8 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(evt.id);
                          }}
                          aria-label={isFav ? 'Remove from saved' : 'Save event'}
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <motion.span
                            key={isFav ? 'fav-on' : 'fav-off'}
                            initial={{ scale: 0.6 }}
                            animate={{ scale: 1 }}
                            transition={{
                              type: 'spring',
                              stiffness: 500,
                              damping: 18,
                            }}
                            className={`material-symbols-outlined text-[18px] ${
                              isFav
                                ? 'material-symbols-filled text-[#fe509c]'
                                : 'text-white'
                            }`}
                          >
                            favorite
                          </motion.span>
                        </motion.button>

                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                          <span className="truncate">{evt.dateLabel}</span>
                          <span className="px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-sm tabular-nums">
                            {evt.priceLabel}
                          </span>
                        </div>
                      </div>

                      <div className="p-4">
                        <h3 className="font-display text-base font-bold text-on-surface leading-snug line-clamp-2 group-hover:text-primary dark:group-hover:text-[#c4b0ff] transition-colors">
                          {evt.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-2 truncate">
                          <span className="material-symbols-outlined text-[15px] text-secondary dark:text-[#ff8cc0] shrink-0">
                            location_on
                          </span>
                          <span className="truncate">{evt.location}</span>
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-2 border-t border-surface-container flex items-center justify-between">
                      <span className="text-[11px] font-medium text-on-surface-variant tabular-nums">
                        {evt.attendeesCount.toLocaleString()} going
                      </span>
                      <span className="text-xs font-semibold text-primary dark:text-[#c4b0ff] group-hover:translate-x-1 transition-transform">
                        Get Tickets →
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="mt-8 text-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenExploreAll}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors cursor-pointer dark:border dark:border-outline-variant/25"
          >
            <span>Explore Full Event Catalog ({events.length} Active)</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
