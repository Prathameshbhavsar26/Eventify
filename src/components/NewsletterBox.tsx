import React, { useState } from 'react';

interface NewsletterBoxProps {
  onSubscribeSuccess: (email: string) => void;
}

export const NewsletterBox: React.FC<NewsletterBoxProps> = ({
  onSubscribeSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribed(true);
    onSubscribeSuccess(trimmed);
  };

  return (
    <section className="w-full py-10 bg-surface">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-gradient-to-r from-primary-fixed/75 via-surface-container-lowest to-secondary-fixed/70 dark:from-[#261b4d] dark:via-surface-container-low dark:to-[#3f162c] border border-outline-variant/40 dark:border-outline-variant/25 p-7 sm:p-10 text-center shadow-sm">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest/80 dark:bg-surface-container text-primary dark:text-[#c4b0ff] text-xs font-bold mb-3">
            <span className="material-symbols-outlined text-sm">mail</span>
            <span>Weekly City Dispatch</span>
          </span>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface tracking-tight mb-2">
            Never Miss Secret Lineups &amp; Early Drops
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-xl mx-auto mb-6">
            Every Thursday morning, receive five hand-picked underground concerts, workshops,
            and members-only promo codes in your inbox.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-sm font-semibold">
              <span className="material-symbols-outlined text-lg">check_circle</span>
              <span>You’re on the list! Watch your inbox this Thursday.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-lg mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="you@example.com"
                aria-label="Email address for weekly digest"
                className="flex-1 px-4 py-3 rounded-full bg-surface-container-lowest border border-outline-variant/60 dark:border-outline-variant/40 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
              >
                Subscribe Free
              </button>
            </form>
          )}

          {error && (
            <p className="text-xs font-medium text-error mt-2.5">{error}</p>
          )}
        </div>
      </div>
    </section>
  );
};
