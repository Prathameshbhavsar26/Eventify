import React, { useState } from 'react';
import { BookedTicket, EventItem } from '../types/event';
import { QrCodeGraphic } from './QrCodeGraphic';
import { SmartImage } from './SmartImage';

interface EventDetailModalProps {
  event: EventItem;
  isFavorite: boolean;
  defaultUserEmail: string | null;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onConfirmBooking: (ticket: BookedTicket) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  isFavorite,
  defaultUserEmail,
  onClose,
  onToggleFavorite,
  onConfirmBooking,
}) => {
  const [selectedTierId, setSelectedTierId] = useState(event.tiers[0]?.id ?? 'tier-0');
  const [quantity, setQuantity] = useState(1);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [holderName, setHolderName] = useState('');
  const [holderEmail, setHolderEmail] = useState(defaultUserEmail ?? '');
  const [bookedPass, setBookedPass] = useState<BookedTicket | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedTier =
    event.tiers.find((t) => t.id === selectedTierId) || event.tiers[0];
  const subtotal = (selectedTier?.price ?? event.price) * quantity;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'EVENTIFY10') {
      setPromoApplied(true);
      setPromoError(null);
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code. Try EVENTIFY10 for 10% off.');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!holderName.trim()) {
      setFormError('Please enter the attendee full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(holderEmail.trim())) {
      setFormError('Please enter a valid attendee email.');
      return;
    }
    setFormError(null);

    const newTicket: BookedTicket = {
      bookingId: `EVT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.fullDate,
      eventLocation: event.location,
      eventImage: event.image,
      tierName: selectedTier?.name ?? 'General Admission',
      quantity,
      totalPaid: finalTotal,
      holderName: holderName.trim(),
      holderEmail: holderEmail.trim(),
      bookedAt: new Date().toLocaleDateString(),
    };

    onConfirmBooking(newTicket);
    setBookedPass(newTicket);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface-container-lowest dark:border dark:border-outline-variant/30 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Cover */}
        <div className="relative h-56 sm:h-64 bg-surface-container overflow-hidden">
          <SmartImage
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(event.id)}
              aria-label={isFavorite ? 'Remove saved event' : 'Save event'}
              className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md text-white flex items-center justify-center cursor-pointer"
            >
              <span
                className={`material-symbols-outlined text-lg ${
                  isFavorite ? 'material-symbols-filled text-[#fe509c]' : 'text-white'
                }`}
              >
                favorite
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md text-white flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span className="inline-block px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold uppercase tracking-wider mb-2">
              {event.categoryLabel}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
              {event.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 mt-1.5 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-base">calendar_month</span>
                {event.fullDate}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-base">location_on</span>
                {event.location}
              </span>
            </p>
          </div>
        </div>

        {/* Body */}
        {bookedPass ? (
          <div className="p-6 sm:p-8 text-center max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <span className="material-symbols-outlined text-3xl">verified</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-on-surface">
              Your Pass Is Confirmed!
            </h3>
            <p className="text-sm text-on-surface-variant mt-1 mb-6">
              Saved to your Eventify Ticket Wallet for {bookedPass.holderName}.
            </p>

            <div className="rounded-2xl bg-surface-container-low dark:border dark:border-outline-variant/25 p-5 flex flex-col sm:flex-row items-center gap-5 text-left mb-6">
              <QrCodeGraphic seed={bookedPass.bookingId} size={108} />
              <div className="space-y-1.5 flex-1">
                <p className="font-mono text-xs font-bold text-primary dark:text-[#c4b0ff]">
                  {bookedPass.bookingId}
                </p>
                <p className="font-display text-base font-bold text-on-surface">
                  {bookedPass.eventTitle}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {bookedPass.tierName} × {bookedPass.quantity} • Total ${bookedPass.totalPaid}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {bookedPass.eventDate} • {bookedPass.eventLocation}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold text-primary dark:text-[#c4b0ff] uppercase tracking-wider mb-1">
                  Hosted by {event.organizer}
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-on-surface-variant">
                  {event.description}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-on-surface mb-3">
                  What to Expect
                </h3>
                <ul className="space-y-2.5">
                  {event.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                    >
                      <span className="material-symbols-outlined text-secondary dark:text-[#ff8cc0] text-lg shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-on-surface mb-3">
                  Select Ticket Tier
                </h3>
                <div className="space-y-3">
                  {event.tiers.map((tier) => {
                    const active = tier.id === selectedTier?.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? 'border-primary bg-primary-fixed/40 dark:bg-primary/20'
                            : 'border-outline-variant/50 dark:border-outline-variant/30 bg-surface-container-low hover:bg-surface-container'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-on-surface">
                            {tier.name}
                          </span>
                          <span className="font-display text-base font-extrabold text-primary dark:text-[#c4b0ff] tabular-nums">
                            {tier.price === 0 ? 'Free' : `$${tier.price}`}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-1">
                          {tier.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Checkout Form */}
            <form
              onSubmit={handleCheckout}
              className="lg:col-span-5 rounded-2xl bg-surface-container-low dark:border dark:border-outline-variant/25 p-5 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-on-surface">
                  Checkout
                </h3>
                <span className="text-xs font-semibold text-secondary dark:text-[#ff8cc0]">
                  {event.spotsLeft} spots left
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-y border-outline-variant/30">
                <span className="text-sm font-medium text-on-surface">Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface font-bold cursor-pointer"
                  >
                    −
                  </button>
                  <span className="font-mono text-sm font-bold tabular-nums w-5 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(8, q + 1))}
                    className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  Attendee Full Name
                </label>
                <input
                  type="text"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  Delivery Email
                </label>
                <input
                  type="email"
                  value={holderEmail}
                  onChange={(e) => setHolderEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  Promo Code (Try EVENTIFY10)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="EVENTIFY10"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-xs text-on-surface focus:outline-none focus:border-primary uppercase"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-3.5 py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-xs font-semibold text-on-surface cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-error mt-1">{promoError}</p>
                )}
                {promoApplied && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
                    10% discount applied (-${discount})
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-outline-variant/30 flex items-center justify-between">
                <span className="text-sm font-semibold text-on-surface">Total Due</span>
                <span className="font-display text-2xl font-extrabold text-on-surface tabular-nums">
                  ${finalTotal}
                </span>
              </div>

              {formError && <p className="text-xs text-error font-medium">{formError}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary shadow-md hover:opacity-95 transition-opacity cursor-pointer"
              >
                {finalTotal === 0 ? 'Claim Free Pass' : `Complete Booking • $${finalTotal}`}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
