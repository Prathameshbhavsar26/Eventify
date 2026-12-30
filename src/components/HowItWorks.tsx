import { motion } from 'motion/react';
import React from 'react';

const STEPS = [
  {
    num: '01',
    icon: 'explore',
    title: 'Discover',
    description:
      'Browse thousands of curated experiences tailored to your passions with hyper-local geo-filters and real-time community picks.',
    numBoxClass: 'bg-primary-fixed text-primary dark:text-[#d8c8ff]',
    iconBoxClass: 'bg-primary/10 dark:bg-primary/25 text-primary dark:text-[#c4b0ff]',
  },
  {
    num: '02',
    icon: 'credit_card',
    title: 'Book Seamlessly',
    description:
      'One-click checkout with Google Pay, Apple Pay, or credit card. Instant ticket sync to Apple Wallet and digital calendar.',
    numBoxClass: 'bg-secondary-fixed text-secondary dark:text-[#ffb0d0]',
    iconBoxClass: 'bg-secondary/10 dark:bg-secondary/25 text-secondary dark:text-[#ff8cc0]',
  },
  {
    num: '03',
    icon: 'qr_code_scanner',
    title: 'Experience & Connect',
    description:
      'Scan in through anti-fraud dynamic QR codes at the door, meet kindred spirits, and savor once-in-a-lifetime moments.',
    numBoxClass: 'bg-tertiary-fixed text-tertiary dark:text-[#ffc6a5]',
    iconBoxClass: 'bg-tertiary/10 dark:bg-tertiary/25 text-tertiary dark:text-[#ffb68e]',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="w-full py-12 bg-surface-container-low relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="text-[11px] leading-4 uppercase tracking-wider text-primary dark:text-[#c4b0ff] font-bold">
            Effortless Ticketing
          </span>
          <h2 className="font-display text-2xl sm:text-[28px] sm:leading-9 font-bold text-on-surface tracking-tight mt-1">
            How Eventify Works
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant mt-2">
            From discovery to the front door in three seamless frictionless steps.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Connecting Dashed Line on Desktop */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 border-t-2 border-dashed border-outline-variant z-0"
          />

          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              className="relative z-10 flex flex-col items-center text-center p-6 rounded-2xl bg-surface-container-lowest dark:border dark:border-outline-variant/25 shadow-sm hover:shadow-xl transition-shadow"
            >
              <motion.div
                whileHover={{ rotate: [0, -6, 6, 0], scale: 1.06 }}
                transition={{ duration: 0.4 }}
                className={`w-16 h-16 rounded-2xl ${step.numBoxClass} flex items-center justify-center mb-4 shadow-inner ring-4 ring-surface-container-low`}
              >
                <span className="font-display text-xl font-bold tabular-nums">
                  {step.num}
                </span>
              </motion.div>
              <div
                className={`w-12 h-12 rounded-full ${step.iconBoxClass} flex items-center justify-center mb-3`}
              >
                <span className="material-symbols-outlined text-2xl">
                  {step.icon}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-on-surface mb-2">
                {step.title}
              </h3>
              <p className="text-sm leading-6 text-on-surface-variant">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
