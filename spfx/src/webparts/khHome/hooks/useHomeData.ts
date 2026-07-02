import * as React from 'react';
import { getHomeConfig } from '@services/config/HomeConfigService';
import { getUpcomingEvents } from '@services/data/EventsService';
import { getFeaturedDocuments } from '@services/data/DocumentService';
import { getMostViewedDocuments, getTrendingTags, type ITrendingTag } from '@services/data/AnalyticsService';
import { getTopExperts } from '@services/data/SmeService';
import { DEFAULT_HOME_CONFIG } from '@constants/home';
import type { IHomeConfig } from '@models/IHomeConfig';
import type { IEvent } from '@models/IEvent';
import type { IDocumentSummary } from '@models/IDocument';
import type { ISmeProfile } from '@models/ISmeProfile';

export interface IUseHomeDataResult {
  config: IHomeConfig;
  events: IEvent[];
  featuredDocuments: IDocumentSummary[];
  mostViewed: IDocumentSummary[];
  trendingTags: ITrendingTag[];
  experts: ISmeProfile[];
  loading: boolean;
  addEvent: (event: IEvent) => void;
}

/**
 * Loads every Home data source in parallel (each service already fails soft
 * to an empty array/bundled default on its own, per HeaderConfigService's
 * pattern) so one slow/broken list never blocks the rest of the page.
 */
export function useHomeData(): IUseHomeDataResult {
  const [config, setConfig] = React.useState<IHomeConfig>(DEFAULT_HOME_CONFIG);
  const [events, setEvents] = React.useState<IEvent[]>([]);
  const [featuredDocuments, setFeaturedDocuments] = React.useState<IDocumentSummary[]>([]);
  const [mostViewed, setMostViewed] = React.useState<IDocumentSummary[]>([]);
  const [trendingTags, setTrendingTags] = React.useState<ITrendingTag[]>([]);
  const [experts, setExperts] = React.useState<ISmeProfile[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;

    (async () => {
      const loadedConfig = await getHomeConfig();
      if (cancelled) return;
      setConfig(loadedConfig);

      const [loadedEvents, loadedFeatured, loadedMostViewed, loadedTags, loadedExperts] = await Promise.all([
        getUpcomingEvents(),
        getFeaturedDocuments(loadedConfig),
        getMostViewedDocuments(),
        getTrendingTags(),
        getTopExperts(),
      ]);

      if (cancelled) return;
      setEvents(loadedEvents);
      setFeaturedDocuments(loadedFeatured);
      setMostViewed(loadedMostViewed);
      setTrendingTags(loadedTags);
      setExperts(loadedExperts);
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const addEvent = React.useCallback((event: IEvent) => {
    setEvents((prev) => {
      if (prev.some((existing) => existing.id === event.id)) return prev;
      return [...prev, event].sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());
    });
  }, []);

  return { config, events, featuredDocuments, mostViewed, trendingTags, experts, loading, addEvent };
}
