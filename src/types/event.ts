export type EventCategoryId =
  | 'music'
  | 'tech'
  | 'food'
  | 'arts'
  | 'wellness'
  | 'startups'
  | 'all';

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  description: string;
  perks: string[];
}

export interface EventItem {
  id: string;
  title: string;
  subtitle?: string;
  category: Exclude<EventCategoryId, 'all'>;
  categoryLabel: string;
  dateLabel: string;
  timeLabel: string;
  fullDate: string;
  location: string;
  city: string;
  price: number;
  priceLabel: string;
  badgeText: string;
  badgeColor: 'primary' | 'secondary' | 'tertiary';
  image: string;
  organizer: string;
  attendeesCount: number;
  spotsLeft: number;
  description: string;
  highlights: string[];
  tiers: TicketTier[];
  isWeekend?: boolean;
  isTrending?: boolean;
  isFree?: boolean;
}

export interface CategoryTile {
  id: Exclude<EventCategoryId, 'all'>;
  name: string;
  countLabel: string;
  icon: string;
  gradientClass: string;
}

export interface BookedTicket {
  bookingId: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventLocation: string;
  eventImage: string;
  tierName: string;
  quantity: number;
  totalPaid: number;
  holderName: string;
  holderEmail: string;
  bookedAt: string;
}

export interface SpotlightItem {
  id: string;
  eventId: string;
  badge: string;
  title: string;
  description: string;
  dateText: string;
  locationText: string;
  image: string;
  ctaText: string;
}

export interface MiniEventItem {
  id: string;
  eventId: string;
  title: string;
  meta: string;
  priceLabel: string;
  image: string;
  actionLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}
