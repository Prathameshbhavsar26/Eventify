import React, { useMemo, useState } from 'react';
import { AVAILABLE_CITIES, CATEGORY_TILES } from '../data/events';
import { EventCategoryId, EventItem } from '../types/event';
import { SmartImage } from './SmartImage';

interface ExploreCatalogViewProps {
  events: EventItem[];
  favorites: string[];
  initialSearch: string;
  initialCity: string;
  initialCategory: EventCategoryId;
  onBackHome: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectEvent: (event: EventItem) => void;
}

export const ExploreCatalogView: React.FC<ExploreCatalogViewProps> = ({
  events,
  favorites,
  initialSearch,
  initialCity,
  initialCategory,
  onBackHome,
  onToggleFavorite,
  onSelectEvent,
}) => {
  const [search, setSearch] = useState(initialSearch);
  const [city, setCity] = useState(initialCity);
  const [category, setCategory] = useState<EventCategoryId>(initialCategory);
  const [onlyFree, setOnlyFree] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc'>('popular');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events
      .filter((e) => {
        if (category !== 'all' && e.category !== category) return false;
        if (city !== 'All Locations' && e.city !== city) return false;
        if (onlyFree && !e.isFree && e.price > 0) return false;
        if (onlySaved && !favorites.includes(e.id)) return false;
        if (
          q &&
          !e.title.toLowerCase().includes(q) &&
          !e.location.toLowerCase().includes(q) &&
          !e.categoryLabel.toLowerCase().includes(q) &&
          !e.organizer.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return b.attendeesCount - a.attendeesCount;
      });
  }, [events, search, city, category, onlyFree, onlySaved, sortBy, favorites]);

  return (
    <div className="min-h-[75vh] bg-surface py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary dark:text-[#c4b0ff] hover:underline mb-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span>Back to Discover Home</span>
            </button>
            <h1 className="font-display text-3xl font-extrabold text-on-surface tracking-tight">
              Full Event Directory
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Showing {filtered.length} of {events.length} curated live experiences
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="rounded-2xl bg-surface-container-lowest dark:border dark:border-outline-variant/25 p-4 mb-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-container-low">
            <span className="material-symbols-outlined text-primary dark:text-[#c4b0ff] text-lg">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Keyword, venue, organizer..."
              className="w-full bg-transparent text-sm text-on-surface placeholder:text-outline focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none cursor-pointer"
            >
              {AVAILABLE_CITIES.map((c) => (
                <option
                  key={c}
                  value={c}
                  className="bg-surface-container-lowest text-on-surface"
                >
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as EventCategoryId)}
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all" className="bg-surface-container-lowest text-on-surface">
                All Categories
              </option>
              {CATEGORY_TILES.map((c) => (
                <option
                  key={c.id}
                  value={c.id}
                  className="bg-surface-container-lowest text-on-surface"
                >
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'popular' | 'price-asc' | 'price-desc')
              }
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low text-sm text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="popular" className="bg-surface-container-lowest text-on-surface">
                Most Popular
              </option>
              <option value="price-asc" className="bg-surface-container-lowest text-on-surface">
                Price: Low to High
              </option>
              <option value="price-desc" className="bg-surface-container-lowest text-on-surface">
                Price: High to Low
              </option>
            </select>
          </div>

          <div className="md:col-span-12 flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setOnlyFree((p) => !p)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                onlyFree
                  ? 'bg-primary text-white'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              Free Entry Only
            </button>
            <button
              type="button"
              onClick={() => setOnlySaved((p) => !p)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                onlySaved
                  ? 'bg-secondary text-white'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              Saved Favorites ({favorites.length})
            </button>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-surface-container-lowest dark:border dark:border-outline-variant/25 p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-outline mb-2">
              search_off
            </span>
            <p className="font-display text-lg font-bold text-on-surface">
              No events match those filters
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCity('All Locations');
                setCategory('all');
                setOnlyFree(false);
                setOnlySaved(false);
              }}
              className="mt-4 px-5 py-2.5 rounded-full text-xs font-semibold bg-primary text-white cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((evt) => {
              const isFav = favorites.includes(evt.id);
              return (
                <article
                  key={evt.id}
                  onClick={() => onSelectEvent(evt)}
                  className="group rounded-2xl overflow-hidden bg-surface-container-lowest dark:border dark:border-outline-variant/25 shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden bg-surface-container">
                      <SmartImage
                        src={evt.image}
                        alt={evt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(evt.id);
                        }}
                        aria-label={isFav ? 'Remove from saved' : 'Save event'}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md text-white flex items-center justify-center cursor-pointer"
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            isFav ? 'material-symbols-filled text-[#fe509c]' : 'text-white'
                          }`}
                        >
                          favorite
                        </span>
                      </button>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                        <span>{evt.dateLabel}</span>
                        <span className="px-2 py-0.5 rounded-md bg-black/55 tabular-nums">
                          {evt.priceLabel}
                        </span>
                      </div>
                    </div>

                    <div className="p-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-[#c4b0ff]">
                        {evt.categoryLabel}
                      </span>
                      <h3 className="font-display text-base font-bold text-on-surface leading-snug mt-1 line-clamp-2">
                        {evt.title}
                      </h3>
                      <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-2 truncate">
                        <span className="material-symbols-outlined text-[15px] text-secondary dark:text-[#ff8cc0]">
                          location_on
                        </span>
                        <span className="truncate">{evt.location}</span>
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-2 border-t border-surface-container flex items-center justify-between">
                    <span className="text-[11px] text-on-surface-variant">
                      {evt.spotsLeft} spots left
                    </span>
                    <span className="text-xs font-semibold text-primary dark:text-[#c4b0ff]">
                      Book →
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
