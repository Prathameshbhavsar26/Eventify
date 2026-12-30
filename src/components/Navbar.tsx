import React, { useState } from 'react';

export type ActiveNavSection = 'explore' | 'categories' | 'how-it-works';

interface NavbarProps {
  activeSection: ActiveNavSection;
  ticketCount: number;
  userEmail: string | null;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigateSection: (section: ActiveNavSection) => void;
  onOpenHostModal: () => void;
  onOpenTicketsModal: () => void;
  onOpenAuthModal: () => void;
  onLogout: () => void;
  onResetHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  ticketCount,
  userEmail,
  theme,
  onToggleTheme,
  onNavigateSection,
  onOpenHostModal,
  onOpenTicketsModal,
  onOpenAuthModal,
  onLogout,
  onResetHome,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = (section: ActiveNavSection) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      activeSection === section
        ? 'text-primary dark:text-[#c4b0ff] font-semibold'
        : 'text-on-surface-variant hover:text-primary dark:hover:text-[#c4b0ff]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-surface/85 dark:bg-surface/90 border-b border-outline-variant/40 dark:border-outline-variant/25 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand + Primary Navigation */}
        <div className="flex items-center gap-7 min-w-0">
          <button
            type="button"
            onClick={onResetHome}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-md shadow-primary/25 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[20px]">confirmation_number</span>
            </div>
            <span className="font-display text-xl font-extrabold tracking-tight text-on-surface">
              Eventify
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            <button
              type="button"
              onClick={() => onNavigateSection('explore')}
              className={navLinkClass('explore')}
            >
              Explore Events
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('categories')}
              className={navLinkClass('categories')}
            >
              Categories
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('how-it-works')}
              className={navLinkClass('how-it-works')}
            >
              How It Works
            </button>
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-9 h-9 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-colors cursor-pointer shrink-0 dark:border dark:border-outline-variant/30"
          >
            <span className="material-symbols-outlined text-[19px]">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTicketsModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors cursor-pointer whitespace-nowrap shrink-0 dark:border dark:border-outline-variant/30"
          >
            <span className="material-symbols-outlined text-[16px] text-primary dark:text-[#c4b0ff]">
              qr_code_2
            </span>
            <span>Tickets</span>
            {ticketCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-primary text-white tabular-nums">
                {ticketCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenHostModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-primary to-secondary shadow-sm hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">add_circle</span>
            <span>Host an Event</span>
          </button>

          {userEmail ? (
            <div className="flex items-center gap-2 pl-1 shrink-0">
              <span
                className="text-xs font-medium text-on-surface-variant max-w-[140px] truncate"
                title={userEmail}
              >
                {userEmail}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-on-surface-variant hover:text-on-surface bg-surface-container hover:bg-surface-container-high transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Log Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="px-4 py-2 rounded-full text-xs font-semibold text-primary dark:text-[#c4b0ff] hover:bg-primary-fixed/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Log In
            </button>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19px]">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/40 bg-surface-container-lowest px-4 py-4 space-y-3">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                onNavigateSection('explore');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-on-surface hover:bg-surface-container"
            >
              Explore Events
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateSection('categories');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-on-surface hover:bg-surface-container"
            >
              Categories
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigateSection('how-it-works');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-on-surface hover:bg-surface-container"
            >
              How It Works
            </button>
          </div>

          <div className="pt-2 border-t border-surface-container flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                onOpenTicketsModal();
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-surface-container-high text-on-surface"
            >
              <span className="material-symbols-outlined text-sm text-primary dark:text-[#c4b0ff]">
                qr_code_2
              </span>
              <span>My Tickets ({ticketCount})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenHostModal();
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-primary to-secondary"
            >
              <span className="material-symbols-outlined text-sm">add_circle</span>
              <span>Host an Event</span>
            </button>
            {userEmail ? (
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="px-3.5 py-2 rounded-full text-xs font-semibold bg-surface-container text-on-surface-variant"
              >
                Log Out ({userEmail})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onOpenAuthModal();
                  setMobileMenuOpen(false);
                }}
                className="px-3.5 py-2 rounded-full text-xs font-semibold text-primary dark:text-[#c4b0ff] bg-primary-fixed"
              >
                Log In / Sign Up
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
