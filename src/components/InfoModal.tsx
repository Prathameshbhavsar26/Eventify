import React from 'react';

export type InfoTopic = 'about' | 'contact' | 'privacy' | 'terms';

interface InfoModalProps {
  topic: InfoTopic;
  onClose: () => void;
}

const INFO_CONTENT: Record<
  InfoTopic,
  { badge: string; title: string; paragraphs: string[] }
> = {
  about: {
    badge: 'About Eventify',
    title: 'Built for Live Culture & Community',
    paragraphs: [
      'Eventify powers curated discovery and zero-fee host ticketing across 40+ cities. From intimate rooftop breathwork and specialty coffee labs to 5,000-person electronic festivals, every pass is protected by dynamic QR verification.',
      'Organizers receive real-time attendance analytics, tiered ticketing, instant attendee check-in, and sub-24-hour direct payouts with zero upfront platform costs.',
    ],
  },
  contact: {
    badge: 'Support & Partnerships',
    title: 'Get in Touch with Eventify',
    paragraphs: [
      'Need help with a booking, venue onboarding, or festival partnership? Reach our community operations team anytime at support@eventify.app.',
      'Organizer priority onboarding inquiries receive a response within 4 business hours.',
    ],
  },
  privacy: {
    badge: 'Privacy Policy',
    title: 'Your Data & Ticket Privacy',
    paragraphs: [
      'Eventify never sells attendee contact records or browsing history. Your saved favorites and ticket passes remain under your control on your device.',
      'Ticket QR passes are generated with unique booking identifiers to protect your event admission at check-in.',
    ],
  },
  terms: {
    badge: 'Terms of Service',
    title: 'Fair Ticketing & Organizer Terms',
    paragraphs: [
      'Tickets purchased through Eventify guarantee verified admission when presented with an active dynamic QR pass. Refund policies are transparently listed by each host prior to checkout.',
      'Hosts agree to deliver accurate event schedules, venue accessibility details, and timely attendee updates.',
    ],
  },
};

export const InfoModal: React.FC<InfoModalProps> = ({ topic, onClose }) => {
  const data = INFO_CONTENT[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-surface-container-lowest dark:border dark:border-outline-variant/30 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary dark:text-[#c4b0ff]">
              {data.badge}
            </span>
            <h2 className="font-display text-2xl font-bold text-on-surface mt-0.5">
              {data.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close info modal"
            className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-on-surface-variant">
          {data.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-sm font-semibold bg-primary text-white cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
