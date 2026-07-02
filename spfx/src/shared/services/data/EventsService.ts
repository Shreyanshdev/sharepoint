import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { getSp } from '@services/integration/spfi';
import { logger } from '@services/integration/logger';
import { LIST_NAMES } from '@constants/lists';
import { MAX_UPCOMING_EVENTS } from '@constants/home';
import type { IEvent } from '@models/IEvent';

interface IEventListItem {
  Id: number;
  Title: string;
  KhEventDate: string;
  KhEventLocation: string | null;
  KhEventDescription: string | null;
  KhEventUrl: { Url: string; Description?: string } | null;
}

function toEvent(item: IEventListItem): IEvent {
  return {
    id: item.Id,
    title: item.Title,
    eventDate: item.KhEventDate,
    location: item.KhEventLocation ?? undefined,
    description: item.KhEventDescription ?? undefined,
    eventUrl: item.KhEventUrl?.Url ?? undefined,
  };
}

/**
 * FR-HOM-4: fetches upcoming (future-only) KhEvents, sorted ascending by date,
 * capped at MAX_UPCOMING_EVENTS. De-duplication is inherent (one fetch, keyed
 * by list item Id) — "no duplication of events" (dev note 4) does not require
 * a sync engine, just the standard single-fetch read this function already is.
 */
export async function getUpcomingEvents(): Promise<IEvent[]> {
  try {
    const sp = getSp();
    const nowIso = new Date().toISOString();

    const items = await sp.web.lists
      .getByTitle(LIST_NAMES.events)
      .items.filter(`KhEventDate ge datetime'${nowIso}'`)
      .orderBy('KhEventDate', true)
      .top(MAX_UPCOMING_EVENTS)<IEventListItem[]>();

    const seen = new Set<number>();
    const events: IEvent[] = [];
    for (const item of items) {
      if (seen.has(item.Id)) continue;
      seen.add(item.Id);
      events.push(toEvent(item));
    }
    return events;
  } catch (err) {
    logger.error('EventsService', 'Failed to load KhEvents — returning empty list', err);
    return [];
  }
}

export interface ICreateEventInput {
  title: string;
  eventDate: string;
  location?: string;
  description?: string;
  eventUrl?: string;
}

/**
 * FR-HOM-5: creates a KhEvents item. Thumbnail upload is out of scope this
 * pass (SharePoint attachment/image upload is nontrivial) — follow-up item.
 */
export async function createEvent(input: ICreateEventInput): Promise<IEvent> {
  const sp = getSp();
  const list = sp.web.lists.getByTitle(LIST_NAMES.events);

  const result = await list.items.add({
    Title: input.title,
    KhEventDate: input.eventDate,
    KhEventLocation: input.location ?? null,
    KhEventDescription: input.description ?? null,
    KhEventUrl: input.eventUrl ? { Url: input.eventUrl } : null,
  });

  const created = await list.items.getById(result.data.Id).select(
    'Id',
    'Title',
    'KhEventDate',
    'KhEventLocation',
    'KhEventDescription',
    'KhEventUrl'
  )<IEventListItem>();

  return toEvent(created);
}
