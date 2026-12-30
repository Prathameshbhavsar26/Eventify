import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
} from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { CategoriesDirectoryModal } from './components/CategoriesDirectoryModal';
import { CategoryGrid } from './components/CategoryGrid';
import { EventDetailModal } from './components/EventDetailModal';
import { ExploreCatalogView } from './components/ExploreCatalogView';
import { FeaturedEvents, FeaturedTab } from './components/FeaturedEvents';
import { Footer } from './components/Footer';
import { HeroSearch } from './components/HeroSearch';
import { HostEventModal } from './components/HostEventModal';
import { HowItWorks } from './components/HowItWorks';
import { InfoModal, InfoTopic } from './components/InfoModal';
import { MomentsGallery } from './components/MomentsGallery';
import { MyTicketsModal } from './components/MyTicketsModal';
import { ActiveNavSection, Navbar } from './components/Navbar';
import { NewsletterBox } from './components/NewsletterBox';
import { OrganizerBanner } from './components/OrganizerBanner';
import { Testimonials } from './components/Testimonials';
import { WeekendSpotlight } from './components/WeekendSpotlight';
import { INITIAL_EVENTS } from './data/events';
import { BookedTicket, EventCategoryId, EventItem } from './types/event';

const STORAGE_KEYS = {
  events: 'eventify_events_v1',
  tickets: 'eventify_tickets_v1',
  favorites: 'eventify_favorites_v1',
  user: 'eventify_user_email_v1',
  theme: 'eventify_theme_v1',
};

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') return saved;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function loadMergedEvents(): EventItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.events);
    if (raw) {
      const parsed = JSON.parse(raw) as EventItem[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Keep user-published events and ensure any newly added default photo events appear
        const existingIds = new Set(parsed.map((e) => e.id));
        const missingDefaults = INITIAL_EVENTS.filter((e) => !existingIds.has(e.id));
        return [...parsed, ...missingDefaults];
      }
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_EVENTS;
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [events, setEvents] = useState<EventItem[]>(loadMergedEvents);

  const [tickets, setTickets] = useState<BookedTicket[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.tickets);
      return raw ? (JSON.parse(raw) as BookedTicket[]) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.favorites);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.user);
    } catch {
      return null;
    }
  });

  // Navigation & Filter States
  const [viewMode, setViewMode] = useState<'home' | 'catalog'>('home');
  const [activeNav, setActiveNav] = useState<ActiveNavSection>('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Locations');
  const [selectedDateFilter, setSelectedDateFilter] = useState('Anytime');
  const [selectedCategory, setSelectedCategory] = useState<EventCategoryId>('all');
  const [featuredTab, setFeaturedTab] = useState<FeaturedTab>('trending');

  // Modals
  const [activeEventModal, setActiveEventModal] = useState<EventItem | null>(null);
  const [showHostModal, setShowHostModal] = useState(false);
  const [showTicketsModal, setShowTicketsModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCategoriesModal, setShowCategoriesModal] = useState(false);
  const [infoTopic, setInfoTopic] = useState<InfoTopic | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Smooth top reading/scroll progress bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Sync light/dark theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
    } catch {
      // ignore
    }
  }, [events]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.tickets, JSON.stringify(tickets));
    } catch {
      // ignore
    }
  }, [tickets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      if (userEmail) localStorage.setItem(STORAGE_KEYS.user, userEmail);
      else localStorage.removeItem(STORAGE_KEYS.user);
    } catch {
      // ignore
    }
  }, [userEmail]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLogout = () => {
    setUserEmail(null);
    showToast('Signed out of Eventify.');
  };

  // Filtered Featured Events
  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((evt) => {
      if (selectedCategory !== 'all' && evt.category !== selectedCategory) return false;
      if (selectedCity !== 'All Locations' && evt.city !== selectedCity) return false;
      if (selectedDateFilter === 'This Weekend' && !evt.isWeekend) return false;
      if (selectedDateFilter === 'Free' && !evt.isFree && evt.price > 0) return false;

      if (featuredTab === 'trending' && !evt.isTrending) return false;
      if (featuredTab === 'weekend' && !evt.isWeekend) return false;
      if (featuredTab === 'free' && !evt.isFree && evt.price > 0) return false;

      if (
        q &&
        !evt.title.toLowerCase().includes(q) &&
        !evt.location.toLowerCase().includes(q) &&
        !evt.categoryLabel.toLowerCase().includes(q) &&
        !evt.organizer.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [
    events,
    searchQuery,
    selectedCity,
    selectedDateFilter,
    selectedCategory,
    featuredTab,
  ]);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((f) => f !== id) : [...prev, id];
      showToast(exists ? 'Removed from saved events' : 'Saved to your favorites');
      return next;
    });
  };

  const handleNavigateSection = (section: ActiveNavSection) => {
    setActiveNav(section);
    setViewMode('home');
    setTimeout(() => {
      const targetId =
        section === 'explore'
          ? 'explore'
          : section === 'categories'
          ? 'categories'
          : 'how-it-works';
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleQuickChipClick = (chip: string) => {
    if (chip === 'Music Festivals') {
      setSelectedCategory('music');
      setFeaturedTab('all');
      setSearchQuery('');
    } else if (chip === 'AI Summits') {
      setSelectedCategory('tech');
      setFeaturedTab('all');
      setSearchQuery('AI');
    } else if (chip === 'Food Markets') {
      setSelectedCategory('food');
      setFeaturedTab('all');
      setSearchQuery('');
    } else if (chip === 'Free Today') {
      setSelectedCategory('all');
      setFeaturedTab('free');
      setSearchQuery('');
    } else if (chip === 'Startup Pitch') {
      setSelectedCategory('startups');
      setFeaturedTab('all');
      setSearchQuery('');
    }
    setViewMode('home');
    document
      .getElementById('explore')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectEventById = (eventId: string) => {
    const found = events.find((e) => e.id === eventId);
    if (found) setActiveEventModal(found);
  };

  const handleConfirmBooking = (ticket: BookedTicket) => {
    setTickets((prev) => [ticket, ...prev]);
    setEvents((prev) =>
      prev.map((e) =>
        e.id === ticket.eventId
          ? {
              ...e,
              attendeesCount: e.attendeesCount + ticket.quantity,
              spotsLeft: Math.max(0, e.spotsLeft - ticket.quantity),
            }
          : e
      )
    );
    showToast(`Ticket booked for ${ticket.eventTitle}!`);
  };

  const handlePublishEvent = (newEvent: EventItem) => {
    setEvents((prev) => [newEvent, ...prev]);
    setFeaturedTab('all');
    setSelectedCategory('all');
    setViewMode('home');
    showToast(`Published "${newEvent.title}" live!`);
    setTimeout(() => {
      document
        .getElementById('explore')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        {/* Smooth Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0%' }}
          className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-primary via-secondary to-tertiary pointer-events-none"
        />

        <Navbar
          activeSection={activeNav}
          ticketCount={tickets.length}
          userEmail={userEmail}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigateSection={handleNavigateSection}
          onOpenHostModal={() => setShowHostModal(true)}
          onOpenTicketsModal={() => setShowTicketsModal(true)}
          onOpenAuthModal={() => setShowAuthModal(true)}
          onLogout={handleLogout}
          onResetHome={() => {
            setViewMode('home');
            setSelectedCategory('all');
            setSearchQuery('');
            setSelectedCity('All Locations');
            setSelectedDateFilter('Anytime');
            setFeaturedTab('trending');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {viewMode === 'catalog' ? (
          <ExploreCatalogView
            events={events}
            favorites={favorites}
            initialSearch={searchQuery}
            initialCity={selectedCity}
            initialCategory={selectedCategory}
            onBackHome={() => setViewMode('home')}
            onToggleFavorite={handleToggleFavorite}
            onSelectEvent={(evt) => setActiveEventModal(evt)}
          />
        ) : (
          <main className="flex-1">
            <HeroSearch
              searchQuery={searchQuery}
              selectedCity={selectedCity}
              selectedDateFilter={selectedDateFilter}
              onSearchQueryChange={setSearchQuery}
              onCityChange={(city) => {
                setSelectedCity(city);
                setFeaturedTab('all');
              }}
              onDateFilterChange={(df) => {
                setSelectedDateFilter(df);
                if (df === 'Free') setFeaturedTab('free');
                else if (df === 'This Weekend') setFeaturedTab('weekend');
              }}
              onSubmitSearch={() => {
                setFeaturedTab('all');
                document
                  .getElementById('explore')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onQuickChipClick={handleQuickChipClick}
              onSelectEventById={handleSelectEventById}
            />

            <CategoryGrid
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setFeaturedTab('all');
                document
                  .getElementById('explore')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onViewAllCategories={() => setShowCategoriesModal(true)}
            />

            <FeaturedEvents
              events={filteredEvents}
              activeTab={featuredTab}
              selectedCategory={selectedCategory}
              favorites={favorites}
              onTabChange={setFeaturedTab}
              onClearCategory={() => setSelectedCategory('all')}
              onToggleFavorite={handleToggleFavorite}
              onSelectEvent={(evt) => setActiveEventModal(evt)}
              onOpenExploreAll={() => setViewMode('catalog')}
            />

            <WeekendSpotlight onSelectEventById={handleSelectEventById} />

            <MomentsGallery onSelectEventById={handleSelectEventById} />

            <HowItWorks />

            <Testimonials />

            <OrganizerBanner
              onGetStartedHost={() => setShowHostModal(true)}
              onExploreFeatures={() => setInfoTopic('about')}
            />

            <NewsletterBox
              onSubscribeSuccess={(email) =>
                showToast(`Subscribed ${email} to Weekly Eventify Picks!`)
              }
            />
          </main>
        )}

        <Footer
          onSelectCategory={(cat) => {
            setViewMode('home');
            setSelectedCategory(cat);
            setFeaturedTab('all');
            setTimeout(() => {
              document
                .getElementById('explore')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 60);
          }}
          onOpenHostModal={() => setShowHostModal(true)}
          onOpenInfoModal={(topic) => setInfoTopic(topic)}
        />

        {/* Modals */}
        {activeEventModal && (
          <EventDetailModal
            event={activeEventModal}
            isFavorite={favorites.includes(activeEventModal.id)}
            defaultUserEmail={userEmail}
            onClose={() => setActiveEventModal(null)}
            onToggleFavorite={handleToggleFavorite}
            onConfirmBooking={handleConfirmBooking}
          />
        )}

        {showHostModal && (
          <HostEventModal
            onClose={() => setShowHostModal(false)}
            onPublishEvent={handlePublishEvent}
          />
        )}

        {showTicketsModal && (
          <MyTicketsModal
            tickets={tickets}
            onClose={() => setShowTicketsModal(false)}
            onExploreEvents={() => setViewMode('catalog')}
          />
        )}

        {showCategoriesModal && (
          <CategoriesDirectoryModal
            onClose={() => setShowCategoriesModal(false)}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setFeaturedTab('all');
              setViewMode('home');
              document
                .getElementById('explore')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          />
        )}

        {showAuthModal && (
          <AuthModal
            onClose={() => setShowAuthModal(false)}
            onLoginSuccess={(email) => {
              setUserEmail(email);
              showToast(`Signed in as ${email}`);
            }}
          />
        )}

        {infoTopic && (
          <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
        )}

        {/* Animated Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#1f1e29] dark:bg-[#eceaf6] text-[#faf9ff] dark:text-[#181720] text-xs sm:text-sm font-medium shadow-2xl border border-white/10 dark:border-black/10"
            >
              <span className="material-symbols-outlined text-base text-secondary dark:text-primary">
                notifications_active
              </span>
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
