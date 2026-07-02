import * as React from 'react';
import { Button } from '@ui/inputs/Button';
import { EmptyState } from '@ui/feedback/states/EmptyState';
import { Skeleton } from '@ui/feedback/states/Skeleton';
import { useCan } from '@hooks/useCan';
import { downloadIcs } from '../utils/generateIcs';
import type { IEvent } from '@models/IEvent';

export interface IUpcomingEventsProps {
  events: IEvent[];
  loading: boolean;
  onAddEventClick: () => void;
  seeAllUrl: string;
}

const MONTH_FORMATTER = new Intl.DateTimeFormat('en-US', { month: 'short' });
const DATE_TIME_FORMATTER = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

const CARD_WIDTH = 280;

const EventCard: React.FC<{ event: IEvent; canAdd: boolean }> = ({ event, canAdd }) => {
  const date = new Date(event.eventDate);
  const month = MONTH_FORMATTER.format(date).toUpperCase();
  const day = date.getDate();

  const imageStyle: React.CSSProperties | undefined = event.imageUrl
    ? {
        backgroundImage: `linear-gradient(180deg, rgba(14,43,99,0.1) 0%, rgba(14,43,99,0.55) 100%), url(${event.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {
        backgroundImage: 'linear-gradient(135deg, #161B3B 0%, #0E2B63 100%)',
      };

  return (
    <article
      className="kh-flex kh-h-full kh-w-[280px] kh-shrink-0 kh-flex-col kh-overflow-hidden kh-rounded-[20px] kh-bg-white kh-shadow-card"
      style={{ scrollSnapAlign: 'start' }}
    >
      <div className="kh-relative kh-h-[160px] kh-w-full" style={imageStyle}>
        <div className="kh-absolute kh-left-4 kh-top-4 kh-flex kh-flex-col kh-text-white">
          <span className="kh-text-xs kh-font-semibold kh-uppercase kh-tracking-wider">{month}</span>
          <span className="kh-text-[32px] kh-font-bold kh-leading-none">{day}</span>
        </div>
      </div>

      <div className="kh-flex kh-flex-1 kh-flex-col kh-gap-3 kh-p-5">
        <h4 className="kh-text-base kh-font-semibold kh-leading-snug kh-text-navy-900">{event.title}</h4>
        <p className="kh-text-sm kh-font-medium kh-text-blue-700">{DATE_TIME_FORMATTER.format(date)}</p>
        <hr className="kh-border-border-200" />
        {event.inviteOnly ? (
          <span className="kh-inline-flex kh-h-8 kh-w-fit kh-items-center kh-rounded-pill kh-border kh-border-border-300 kh-px-4 kh-text-xs kh-font-semibold kh-uppercase kh-tracking-wide kh-text-ink-500">
            By Invite Only
          </span>
        ) : canAdd ? (
          <Button variant="outline" size="small" onClick={() => downloadIcs(event)} className="kh-w-fit kh-rounded-pill">
            Add to Calendar
          </Button>
        ) : null}
      </div>
    </article>
  );
};

/**
 * FR-HOM-4 — Figma Event.svg: 280×330 cards, horizontal row + dots below.
 */
export const UpcomingEvents: React.FC<IUpcomingEventsProps> = ({
  events,
  loading,
  onAddEventClick,
  seeAllUrl,
}) => {
  const { can: canAddEvent } = useCan('home.addEvent');
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const pageCount = Math.max(1, Math.ceil(events.length / 3));

  const scrollToPage = (page: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(page, pageCount - 1));
    el.scrollTo({ left: clamped * CARD_WIDTH * 3, behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  return (
    <section className="kh-flex kh-flex-col kh-gap-5">
      <div className="kh-flex kh-flex-wrap kh-items-start kh-justify-between kh-gap-3">
        <div className="kh-flex kh-flex-col kh-gap-1">
          <h2 className="kh-text-[22px] kh-font-semibold kh-text-navy-900">Upcoming Events</h2>
          {canAddEvent ? (
            <button
              type="button"
              onClick={onAddEventClick}
              className="kh-w-fit kh-text-sm kh-font-medium kh-text-blue-700 hover:kh-underline"
            >
              + Add Event
            </button>
          ) : null}
        </div>
        <a href={seeAllUrl} className="kh-text-sm kh-font-medium kh-text-navy-900 kh-underline hover:kh-text-blue-700">
          See all
        </a>
      </div>

      {loading ? (
        <Skeleton variant="grid" count={3} />
      ) : events.length === 0 ? (
        <EmptyState title="No upcoming events" description="Check back soon for new events." />
      ) : (
        <>
          <div
            ref={scrollerRef}
            className="kh-flex kh-gap-5 kh-overflow-x-auto kh-pb-2 kh-scroll-smooth"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {events.map((event) => (
              <EventCard key={event.id} event={event} canAdd={canAddEvent} />
            ))}
          </div>

          {events.length > 3 ? (
            <div className="kh-flex kh-items-center kh-justify-center kh-gap-3">
              <button
                type="button"
                aria-label="Previous events"
                onClick={() => scrollToPage(activeIndex - 1)}
                className="kh-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-pill kh-border kh-border-border-200 kh-text-navy-900"
              >
                ‹
              </button>
              <div className="kh-flex kh-gap-2">
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to page ${i + 1}`}
                    aria-current={i === activeIndex}
                    onClick={() => scrollToPage(i)}
                    className={`kh-h-2 kh-w-2 kh-rounded-pill ${i === activeIndex ? 'kh-bg-navy-900' : 'kh-bg-border-300'}`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next events"
                onClick={() => scrollToPage(activeIndex + 1)}
                className="kh-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-pill kh-border kh-border-border-200 kh-text-navy-900"
              >
                ›
              </button>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
};

export default UpcomingEvents;
