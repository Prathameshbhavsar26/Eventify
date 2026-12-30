import { motion } from 'motion/react';
import React from 'react';
import { SmartImage } from './SmartImage';

interface OrganizerBannerProps {
  onGetStartedHost: () => void;
  onExploreFeatures: () => void;
}

const METRICS = [
  { value: '0%', label: 'Setup or Monthly Fee', colorClass: 'text-[#faf9ff]' },
  { value: '40k+', label: 'Active Hosts', colorClass: 'text-[#ffd9e3]' },
  { value: '99.9%', label: 'Check-in Uptime', colorClass: 'text-[#e8ddff]' },
  { value: '<24h', label: 'Direct Payouts', colorClass: 'text-[#ffdbc9]' },
];

export const OrganizerBanner: React.FC<OrganizerBannerProps> = ({
  onGetStartedHost,
  onExploreFeatures,
}) => {
  return (
    <section className="w-full py-10 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden bg-[#24232d] dark:bg-[#191824] p-6 md:p-10 text-[#f1f0f6] shadow-2xl dark:border dark:border-outline-variant/25"
        >
          {/* Subtle Atmospheric Background Photo */}
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <SmartImage
              src="/src/assets/images/event_art_installation_1798613637440.jpg"
              alt=""
              className="w-full h-full object-cover animate-ken-burns"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1e1d29] via-[#1e1d29]/90 to-[#1e1d29]/75" />

          {/* Floating Ambient Background Glows */}
          <div className="pointer-events-none absolute -right-20 -bottom-20 w-96 h-96 bg-primary-container/40 blur-3xl rounded-full animate-float-slow" />
          <div className="pointer-events-none absolute left-10 -top-20 w-80 h-80 bg-secondary-container/30 blur-3xl rounded-full animate-float-delayed" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#e8ddff]/15 text-[#e8ddff] text-xs font-semibold w-fit mb-4">
                <span className="material-symbols-outlined text-sm">campaign</span>
                <span>For Organizers &amp; Creators</span>
              </span>

              <h2 className="font-display text-3xl sm:text-4xl sm:leading-[48px] font-bold text-[#faf9ff] tracking-tight mb-3 [text-wrap:balance]">
                Host Your Own Unforgettable Event
              </h2>

              <p className="text-base sm:text-lg text-[#dad9df] max-w-2xl mb-6">
                Join over 40,000+ creators and organizers worldwide. Deploy real-time analytics,
                dynamic tiered ticketing, automated reminders, and instant payouts with zero upfront fees.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onGetStartedHost}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary shadow-[0_10px_25px_-5px_rgba(113,56,245,0.4)] hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  Get Started as Host
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  onClick={onExploreFeatures}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold text-[#faf9ff] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Explore Organizer Features →
                </motion.button>
              </div>
            </div>

            {/* Organizer Metric Tiles */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {METRICS.map((m, idx) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4, backgroundColor: 'rgba(255,255,255,0.13)' }}
                  className="p-4 rounded-2xl bg-white/8 backdrop-blur-md flex flex-col border border-white/10 transition-colors"
                >
                  <span
                    className={`font-display text-3xl sm:text-4xl font-extrabold leading-none mb-1.5 tabular-nums ${m.colorClass}`}
                  >
                    {m.value}
                  </span>
                  <span className="text-xs sm:text-[13px] text-[#dad9df]">
                    {m.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
