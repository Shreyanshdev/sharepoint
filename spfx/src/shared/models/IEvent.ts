export interface IEvent {
  id: number;
  title: string;
  eventDate: string;
  location?: string;
  description?: string;
  eventUrl?: string;
  /** When true, show "BY INVITE ONLY" pill instead of Add to Calendar (Event.svg). */
  inviteOnly?: boolean;
  /** Optional hero image for the card (falls back to gradient). */
  imageUrl?: string;
}
