import React, { useState } from 'react';
import { AVAILABLE_CITIES, CATEGORY_TILES } from '../data/events';
import { EventCategoryId, EventItem } from '../types/event';

interface HostEventModalProps {
  onClose: () => void;
  onPublishEvent: (event: EventItem) => void;
}

const DEFAULT_COVER_BY_CATEGORY: Record<Exclude<EventCategoryId, 'all'>, string> = {
  music: '/src/assets/images/event_neon_horizon_1795792511957.jpg',
  tech: '/src/assets/images/event_ai_summit_1795792511872.jpg',
  food: '/src/assets/images/event_night_market_1795792512519.jpg',
  arts: '/src/assets/images/mini_standup_comedy_1795792511732.jpg',
  wellness: '/src/assets/images/mini_sunset_yoga_1795792512714.jpg',
  startups: '/src/assets/images/event_founders_pitch_1795792511702.jpg',
};

export const HostEventModal: React.FC<HostEventModalProps> = ({
  onClose,
  onPublishEvent,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<EventCategoryId, 'all'>>('music');
  const [city, setCity] = useState('New York');
  const [venue, setVenue] = useState('');
  const [dateLabel, setDateLabel] = useState('Sat, Nov 23');
  const [timeLabel, setTimeLabel] = useState('7:30 PM');
  const [price, setPrice] = useState('35');
  const [organizer, setOrganizer] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !venue.trim()) {
      setError('Please provide both an event title and venue.');
      return;
    }

    const numericPrice = Math.max(0, Number(price) || 0);
    const catTile = CATEGORY_TILES.find((c) => c.id === category);

    const newEvent: EventItem = {
      id: `evt-${Date.now()}`,
      title: title.trim(),
      category,
      categoryLabel: catTile?.name ?? 'Event',
      dateLabel: dateLabel.trim() || 'Sat, Nov 23',
      timeLabel: timeLabel.trim() || '7:30 PM',
      fullDate: `${dateLabel.trim() || 'Sat, Nov 23'} • ${timeLabel.trim() || '7:30 PM'}`,
      location: `${venue.trim()}, ${city}`,
      city,
      price: numericPrice,
      priceLabel: numericPrice === 0 ? 'Free' : `$${numericPrice}`,
      badgeText: (catTile?.name ?? 'LIVE').toUpperCase(),
      badgeColor: category === 'tech' ? 'secondary' : category === 'food' ? 'tertiary' : 'primary',
      image: DEFAULT_COVER_BY_CATEGORY[category],
      organizer: organizer.trim() || 'Independent Eventify Host',
      attendeesCount: 1,
      spotsLeft: 75,
      description:
        description.trim() ||
        'A newly launched community gathering hosted on Eventify featuring instant QR check-in and curated local connections.',
      highlights: [
        'Instant dynamic QR check-in at the venue door',
        'Direct attendee updates & calendar sync',
        'Curated Eventify community gathering',
      ],
      tiers: [
        {
          id: 'tier-host-ga',
          name: numericPrice === 0 ? 'Free Community RSVP' : 'General Admission',
          price: numericPrice,
          description: 'Standard entry ticket with dynamic QR access pass',
          perks: ['Instant digital pass', 'Calendar sync'],
        },
      ],
      isWeekend: true,
      isTrending: true,
      isFree: numericPrice === 0,
    };

    onPublishEvent(newEvent);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface-container-lowest dark:border dark:border-outline-variant/30 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary dark:text-[#c4b0ff]">
              Creator Studio
            </span>
            <h2 className="font-display text-2xl font-bold text-on-surface mt-0.5">
              Publish a Live Event
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">
              Event Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Sunset Vinyl Listening & Ramen Pop-Up"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as Exclude<EventCategoryId, 'all'>)
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none"
              >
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

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                City
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none"
              >
                {AVAILABLE_CITIES.filter((c) => c !== 'All Locations').map((c) => (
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Venue Name *
              </label>
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="Loft 42, SoHo"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Ticket Price (USD, 0 for Free)
              </label>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Date Label
              </label>
              <input
                type="text"
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Time
              </label>
              <input
                type="text"
                value={timeLabel}
                onChange={(e) => setTimeLabel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                Host / Collective
              </label>
              <input
                type="text"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                placeholder="Your Studio"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell attendees what makes this gathering unforgettable..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          {error && <p className="text-xs font-medium text-error">{error}</p>}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-sm font-semibold bg-surface-container-high text-on-surface cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary shadow-md cursor-pointer"
            >
              Publish Event Live
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
