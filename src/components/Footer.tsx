import React from 'react';
import { EventCategoryId } from '../types/event';

interface FooterProps {
  onSelectCategory: (cat: EventCategoryId) => void;
  onOpenHostModal: () => void;
  onOpenInfoModal: (topic: 'about' | 'contact' | 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenHostModal,
  onOpenInfoModal,
}) => {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/40 dark:border-outline-variant/25 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-outline-variant/30">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-[18px]">
                  confirmation_number
                </span>
              </div>
              <span className="font-display text-lg font-extrabold text-on-surface">
                Eventify
              </span>
            </div>
            <p className="text-xs leading-relaxed text-on-surface-variant max-w-xs">
              Connecting curious explorers with unforgettable live concerts, workshops,
              summits, and culinary pop-ups around the world.
            </p>
          </div>

          {/* Discover */}
          <div>
            <h3 className="font-display text-sm font-bold text-on-surface mb-3">
              Discover
            </h3>
            <ul className="space-y-2 text-xs text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('music')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Music &amp; Festivals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('tech')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Tech &amp; AI Summits
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('food')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Food &amp; Night Markets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('wellness')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Wellness &amp; Arts
                </button>
              </li>
            </ul>
          </div>

          {/* Organizers */}
          <div>
            <h3 className="font-display text-sm font-bold text-on-surface mb-3">
              For Organizers
            </h3>
            <ul className="space-y-2 text-xs text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={onOpenHostModal}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Publish an Event
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('about')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Creator Payouts &amp; Pricing
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display text-sm font-bold text-on-surface mb-3">
              Company
            </h3>
            <ul className="space-y-2 text-xs text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('about')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  About Eventify
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('contact')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Contact Support
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('privacy')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('terms')}
                  className="hover:text-primary dark:hover:text-[#c4b0ff] transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-on-surface-variant">
          <p>© {new Date().getFullYear()} Eventify Inc. All rights reserved.</p>
          <p>Curated live experiences across 40+ cities.</p>
        </div>
      </div>
    </footer>
  );
};
