import { motion } from 'motion/react';
import React from 'react';
import { TESTIMONIALS } from '../data/events';
import { SmartImage } from './SmartImage';

export const Testimonials: React.FC = () => {
  return (
    <section className="w-full py-12 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="text-[11px] leading-4 uppercase tracking-wider text-secondary dark:text-[#ff8cc0] font-bold">
              Community Love
            </span>
            <h2 className="font-display text-2xl sm:text-[28px] sm:leading-9 font-bold text-on-surface tracking-tight mt-1">
              Loved by 120,000+ Eventgoers
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-on-surface-variant">
              Overall Rating:
            </span>
            <div
              className="flex text-secondary dark:text-[#ff8cc0]"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: 0.1 + i * 0.06,
                    type: 'spring',
                    stiffness: 400,
                    damping: 18,
                  }}
                  className="material-symbols-outlined material-symbols-filled text-lg"
                >
                  star
                </motion.span>
              ))}
            </div>
            <span className="font-display text-xl font-bold text-on-surface ml-1 tabular-nums">
              4.9
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-surface-container-lowest dark:border dark:border-outline-variant/25 shadow-[0_10px_30px_-10px_rgba(113,56,245,0.06)] dark:shadow-none hover:shadow-xl transition-shadow flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex text-secondary dark:text-[#ff8cc0] mb-3"
                  aria-label={`${review.rating} stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined material-symbols-filled text-base"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-sm sm:text-[15px] leading-6 text-on-surface mb-5 italic">
                  {review.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-surface-container">
                <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 ring-2 ring-primary/20">
                  <SmartImage
                    src={review.avatar}
                    alt={review.name}
                    fallbackIcon="person"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-on-surface">
                    {review.name}
                  </p>
                  <p className="text-xs text-on-surface-variant">{review.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
