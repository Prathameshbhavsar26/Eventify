import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { MINI_EVENTS, SPOTLIGHT_SLIDES } from '../data/events';
import { SmartImage } from './SmartImage';

interface WeekendSpotlightProps {
  onSelectEventById: (eventId: string) => void;
}

const SLIDE_DURATION_MS = 6500;

export const WeekendSpotlight: React.FC<WeekendSpotlightProps> = ({
  onSelectEventById,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 23 * 60 + 48);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600 + 23 * 60 + 48));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (paused) return;
    const auto = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SPOTLIGHT_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(auto);
  }, [paused]);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const slide = SPOTLIGHT_SLIDES[slideIndex];

  return (
    <section className="w-full py-10 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6"
        >
          <div>
            <span className="text-[11px] leading-4 uppercase tracking-wider text-tertiary dark:text-[#ffb68e] font-bold">
              Don’t Miss Out
            </span>
            <h2 className="font-display text-2xl sm:text-[28px] sm:leading-9 font-bold text-on-surface tracking-tight mt-0.5">
              This Weekend’s Spotlight
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low dark:border dark:border-outline-variant/25 text-xs font-semibold text-on-surface">
            <span className="material-symbols-outlined text-sm text-secondary dark:text-[#ff8cc0]">
              timer
            </span>
            <span>Flash Presale Ends In</span>
            <span className="font-mono text-primary dark:text-[#c4b0ff] tabular-nums">
              {hours}:{mins}:{secs}
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Spotlight Showcase Card (Explicit dark backdrop in both modes) */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-8 relative rounded-3xl overflow-hidden bg-[#24232d] dark:bg-[#191824] text-[#f1f0f6] min-h-[360px] flex flex-col justify-end p-6 sm:p-8 shadow-xl dark:border dark:border-outline-variant/25"
          >
            {/* Cross-fading Ken Burns Background Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <div className="w-full h-full animate-ken-burns">
                  <SmartImage
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover opacity-65"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f1e28] via-[#1f1e28]/65 to-transparent dark:from-[#151420] dark:via-[#151420]/70" />
              </motion.div>
            </AnimatePresence>

            {/* Animated Content Slide */}
            <div className="relative z-10 max-w-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#fe509c] text-[#3e001f] text-[11px] font-bold uppercase tracking-wider">
                      {slide.badge}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[#faf9ff] text-xs font-medium">
                      {slide.dateText}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#faf9ff] leading-tight mb-2">
                    {slide.title}
                  </h3>

                  <p className="text-sm text-[#dad9df] leading-relaxed mb-5">
                    {slide.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectEventById(slide.eventId)}
                    className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-95 transition-opacity shadow-lg cursor-pointer whitespace-nowrap"
                  >
                    {slide.ctaText}
                  </motion.button>
                  <span className="text-xs text-[#dad9df] hidden sm:inline-flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">
                      location_on
                    </span>
                    {slide.locationText}
                  </span>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    aria-label="Previous spotlight slide"
                    onClick={() =>
                      setSlideIndex((prev) =>
                        prev === 0 ? SPOTLIGHT_SLIDES.length - 1 : prev - 1
                      )
                    }
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">
                      chevron_left
                    </span>
                  </motion.button>
                  <div className="flex items-center gap-1.5 px-1">
                    {SPOTLIGHT_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setSlideIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === slideIndex ? 'w-6 bg-[#fe509c]' : 'w-1.5 bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    aria-label="Next spotlight slide"
                    onClick={() =>
                      setSlideIndex((prev) => (prev + 1) % SPOTLIGHT_SLIDES.length)
                    }
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">
                      chevron_right
                    </span>
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Auto-Advance Progress Indicator */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
              <motion.div
                key={`${slideIndex}-${paused}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0 : 1 }}
                transition={{
                  duration: paused ? 0 : SLIDE_DURATION_MS / 1000,
                  ease: 'linear',
                }}
                style={{ transformOrigin: 'left' }}
                className="h-full bg-gradient-to-r from-primary via-[#fe509c] to-[#ffb68e]"
              />
            </div>
          </div>

          {/* Right Column: Intimate Classes & Pop-ups */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            {MINI_EVENTS.map((mini, idx) => (
              <motion.button
                key={mini.id}
                type="button"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ x: 4, scale: 1.01 }}
                onClick={() => onSelectEventById(mini.eventId)}
                className="group p-3.5 rounded-2xl bg-surface-container-lowest dark:border dark:border-outline-variant/25 shadow-sm hover:shadow-lg transition-shadow text-left flex items-center gap-3.5 cursor-pointer flex-1"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                  <SmartImage
                    src={mini.image}
                    alt={mini.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-on-surface-variant">
                    {mini.meta}
                  </p>
                  <h4 className="font-display text-sm font-bold text-on-surface leading-snug line-clamp-2 mt-0.5 group-hover:text-primary dark:group-hover:text-[#c4b0ff] transition-colors">
                    {mini.title}
                  </h4>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-bold text-on-surface tabular-nums">
                      {mini.priceLabel}
                    </span>
                    <span className="text-xs font-semibold text-primary dark:text-[#c4b0ff] group-hover:translate-x-1 transition-transform">
                      {mini.actionLabel}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
