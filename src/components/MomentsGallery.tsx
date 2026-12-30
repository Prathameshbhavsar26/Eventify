import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { GALLERY_MOMENTS, GalleryMoment } from '../data/events';
import { SmartImage } from './SmartImage';

interface MomentsGalleryProps {
  onSelectEventById: (eventId: string) => void;
}

export const MomentsGallery: React.FC<MomentsGalleryProps> = ({
  onSelectEventById,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const bentoMoments = GALLERY_MOMENTS.slice(0, 6);
  const topReel = [...GALLERY_MOMENTS.slice(0, 6), ...GALLERY_MOMENTS.slice(0, 6)];
  const bottomReel = [...GALLERY_MOMENTS.slice(6, 12), ...GALLERY_MOMENTS.slice(6, 12)];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_MOMENTS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_MOMENTS.length) % GALLERY_MOMENTS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const activePhoto: GalleryMoment | null =
    lightboxIndex !== null ? GALLERY_MOMENTS[lightboxIndex] : null;

  return (
    <section
      id="moments"
      className="w-full py-12 bg-surface-container-low/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <span className="text-[11px] leading-4 uppercase tracking-wider text-primary dark:text-[#c4b0ff] font-bold">
              Captured Across Cities
            </span>
            <h2 className="font-display text-2xl sm:text-[32px] sm:leading-10 font-extrabold text-on-surface tracking-tight mt-1">
              Live Moments &amp; Photo Gallery
            </h2>
          </div>
          <p className="text-sm text-on-surface-variant max-w-md">
            Hover to pause the live reel or click any photograph to explore the
            full image and reserve a spot at the next session.
          </p>
        </motion.div>
      </div>

      {/* Dual-Track Infinite Animated Photo Marquee */}
      <div className="marquee-wrapper space-y-4 mb-10">
        {/* Track 1: Scrolls Left */}
        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-surface-container-low to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-surface-container-low to-transparent z-10" />

          <div className="animate-marquee-left gap-4 px-2">
            {topReel.map((item, idx) => (
              <button
                key={`top-${item.id}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx % 6)}
                className="group relative w-[260px] sm:w-[320px] h-44 sm:h-48 rounded-2xl overflow-hidden shrink-0 bg-surface-container shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer text-left"
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-[11px] font-medium text-white/80">
                    {item.category} · {item.city}
                  </p>
                  <p className="font-display text-sm font-bold leading-snug truncate mt-0.5">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Track 2: Scrolls Right */}
        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-surface-container-low to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-surface-container-low to-transparent z-10" />

          <div className="animate-marquee-right gap-4 px-2">
            {bottomReel.map((item, idx) => (
              <button
                key={`bottom-${item.id}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(6 + (idx % 6))}
                className="group relative w-[240px] sm:w-[290px] h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-surface-container shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer text-left"
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-[11px] font-medium text-white/80">
                    {item.category} · {item.city}
                  </p>
                  <p className="font-display text-sm font-bold leading-snug truncate mt-0.5">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Bento Mosaic */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bentoMoments.map((item, idx) => {
            const isWide = item.aspect === 'wide';
            return (
              <motion.button
                key={`bento-${item.id}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className={`group relative overflow-hidden rounded-3xl bg-[#24232d] text-left cursor-pointer shadow-md hover:shadow-2xl transition-shadow dark:border dark:border-outline-variant/25 ${
                  isWide ? 'sm:col-span-2 h-64 sm:h-72' : 'h-64 sm:h-72'
                }`}
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200">
                  <span className="material-symbols-outlined text-[18px]">
                    open_in_full
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="text-xs font-medium text-white/80">
                    {item.category} · {item.city}
                  </p>
                  <h3 className="font-display text-lg font-bold leading-snug mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Animated Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#181722] border border-white/10 shadow-2xl"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-black overflow-hidden">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo viewer"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>

                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_MOMENTS.length) %
                        GALLERY_MOMENTS.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_MOMENTS.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-medium text-[#dad9df]">
                    {activePhoto.category} · {activePhoto.city} ·{' '}
                    <span className="tabular-nums">
                      {lightboxIndex + 1} / {GALLERY_MOMENTS.length}
                    </span>
                  </p>
                  <h3 className="font-display text-xl font-bold mt-0.5">
                    {activePhoto.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const id = activePhoto.eventId;
                    setLightboxIndex(null);
                    onSelectEventById(id);
                  }}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  View Event &amp; Book
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
