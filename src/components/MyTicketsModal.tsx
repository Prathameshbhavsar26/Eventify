import React from 'react';
import { BookedTicket } from '../types/event';
import { QrCodeGraphic } from './QrCodeGraphic';
import { SmartImage } from './SmartImage';

interface MyTicketsModalProps {
  tickets: BookedTicket[];
  onClose: () => void;
  onExploreEvents: () => void;
}

export const MyTicketsModal: React.FC<MyTicketsModalProps> = ({
  tickets,
  onClose,
  onExploreEvents,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-surface-container-lowest dark:border dark:border-outline-variant/30 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary dark:text-[#c4b0ff]">
              Ticket Wallet
            </span>
            <h2 className="font-display text-2xl font-bold text-on-surface mt-0.5">
              My Confirmed Passes ({tickets.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ticket wallet"
            className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {tickets.length === 0 ? (
          <div className="rounded-2xl bg-surface-container-low dark:border dark:border-outline-variant/20 p-10 text-center">
            <span className="material-symbols-outlined text-4xl text-outline mb-2">
              confirmation_number
            </span>
            <h3 className="font-display text-lg font-bold text-on-surface">
              No passes yet
            </h3>
            <p className="text-sm text-on-surface-variant mt-1 mb-5">
              Book an event to generate instant anti-fraud QR passes right here.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreEvents();
              }}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-primary to-secondary cursor-pointer"
            >
              Browse Events
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <div
                key={ticket.bookingId}
                className="rounded-2xl bg-surface-container-low dark:border dark:border-outline-variant/25 p-4 flex flex-col sm:flex-row items-center gap-4"
              >
                <div className="w-full sm:w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                  <SmartImage
                    src={ticket.eventImage}
                    alt={ticket.eventTitle}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <span className="font-mono text-[11px] font-bold text-primary dark:text-[#c4b0ff]">
                    {ticket.bookingId}
                  </span>
                  <h3 className="font-display text-base font-bold text-on-surface truncate">
                    {ticket.eventTitle}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {ticket.eventDate} • {ticket.eventLocation}
                  </p>
                  <p className="text-xs font-medium text-on-surface mt-1">
                    {ticket.tierName} × {ticket.quantity} •{' '}
                    <span className="tabular-nums font-bold">
                      ${ticket.totalPaid}
                    </span>
                  </p>
                </div>

                <QrCodeGraphic seed={ticket.bookingId} size={84} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
