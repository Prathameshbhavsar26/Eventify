import { motion } from 'motion/react';
import React from 'react';
import { CATEGORY_TILES } from '../data/events';
import { EventCategoryId } from '../types/event';

interface CategoryGridProps {
  selectedCategory: EventCategoryId;
  onSelectCategory: (category: EventCategoryId) => void;
  onViewAllCategories: () => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  selectedCategory,
  onSelectCategory,
  onViewAllCategories,
}) => {
  return (
    <section id="categories" className="w-full py-10 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between gap-4 mb-6"
        >
          <div>
            <span className="text-[11px] leading-4 uppercase tracking-wider text-primary dark:text-[#c4b0ff] font-bold">
              Curated Worlds
            </span>
            <h2 className="font-display text-2xl sm:text-[28px] sm:leading-9 font-bold text-on-surface tracking-tight mt-0.5">
              Browse by Category
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllCategories}
            className="text-sm font-semibold text-primary dark:text-[#c4b0ff] hover:underline flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>View All Genres</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORY_TILES.map((cat, idx) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                type="button"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectCategory(isSelected ? 'all' : cat.id)}
                className={`shimmer-card group relative overflow-hidden rounded-2xl p-5 text-left bg-gradient-to-br ${cat.gradientClass} transition-shadow cursor-pointer shadow-sm hover:shadow-xl ${
                  isSelected
                    ? 'ring-4 ring-primary/35 dark:ring-primary/50 scale-[1.02]'
                    : 'dark:border dark:border-white/10'
                }`}
              >
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.4 }}
                  className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4"
                >
                  <span className="material-symbols-outlined text-[22px] text-white">
                    {cat.icon}
                  </span>
                </motion.div>
                <p className="font-display text-base font-bold text-white leading-tight">
                  {cat.name}
                </p>
                <p className="text-xs text-white/85 mt-1 font-medium">
                  {cat.countLabel}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
