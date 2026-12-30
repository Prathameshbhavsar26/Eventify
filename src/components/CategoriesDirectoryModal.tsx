import React from 'react';
import { ALL_GENRE_DIRECTORY } from '../data/events';
import { EventCategoryId } from '../types/event';

interface CategoriesDirectoryModalProps {
  onClose: () => void;
  onSelectCategory: (cat: EventCategoryId) => void;
}

export const CategoriesDirectoryModal: React.FC<CategoriesDirectoryModalProps> = ({
  onClose,
  onSelectCategory,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl bg-surface-container-lowest dark:border dark:border-outline-variant/30 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary dark:text-[#c4b0ff]">
              Full Directory
            </span>
            <h2 className="font-display text-2xl font-bold text-on-surface mt-0.5">
              All Event Genres &amp; Subcategories
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close directory"
            className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ALL_GENRE_DIRECTORY.map((genre) => (
            <button
              key={genre.name}
              type="button"
              onClick={() => {
                onSelectCategory(genre.category);
                onClose();
              }}
              className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-surface-container-low hover:bg-primary-fixed/60 transition-colors text-left cursor-pointer group dark:border dark:border-outline-variant/20"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/25 text-primary dark:text-[#c4b0ff] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">{genre.icon}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-on-surface truncate group-hover:text-primary dark:group-hover:text-[#c4b0ff]">
                    {genre.name}
                  </p>
                  <p className="text-xs text-on-surface-variant capitalize">
                    {genre.category} • {genre.count} upcoming
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:text-primary dark:group-hover:text-[#c4b0ff]">
                chevron_right
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
