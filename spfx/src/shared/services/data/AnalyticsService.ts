import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { getSp } from '@services/integration/spfi';
import { logger } from '@services/integration/logger';
import { LIST_NAMES } from '@constants/lists';
import { MAX_MOST_VIEWED, MAX_TRENDING_TAGS } from '@constants/home';
import type { IDocumentSummary } from '@models/IDocument';

type FileType = IDocumentSummary['fileType'];

interface ILibraryListItem {
  Id: number;
  FileLeafRef: string;
  FileRef: string;
  KhDocType: string | null;
  Modified: string;
  KhViewCount: number | null;
}

const DOC_TYPE_TO_FILE_TYPE: Record<string, FileType> = {
  Word: 'word',
  Excel: 'excel',
  PowerPoint: 'powerpoint',
  PDF: 'pdf',
  OneNote: 'onenote',
  Visio: 'visio',
  Image: 'image',
  Video: 'video',
};

function toFileType(khDocType: string | null): FileType {
  return (khDocType && DOC_TYPE_TO_FILE_TYPE[khDocType]) || 'generic';
}

function toDocumentSummary(item: ILibraryListItem): IDocumentSummary {
  return {
    id: item.Id,
    name: item.FileLeafRef,
    url: item.FileRef,
    fileType: toFileType(item.KhDocType),
    modified: item.Modified,
    viewCount: item.KhViewCount ?? undefined,
  };
}

const FILES_ONLY_FILTER = 'FSObjType eq 0';

/**
 * FR-HOM-8 (Populars — Most Viewed): real telemetry aggregation (S9 Insights)
 * doesn't exist yet, but KhViewCount is a live, provisioned column — this is
 * a real query/sort over real data, not a stub.
 */
export async function getMostViewedDocuments(): Promise<IDocumentSummary[]> {
  try {
    const sp = getSp();
    const items = await sp.web.lists
      .getByTitle(LIST_NAMES.knowledgeLibrary)
      .items.select('Id', 'FileLeafRef', 'FileRef', 'KhDocType', 'Modified', 'KhViewCount')
      .filter(FILES_ONLY_FILTER)
      .orderBy('KhViewCount', false)
      .top(MAX_MOST_VIEWED)<ILibraryListItem[]>();

    return items.map(toDocumentSummary);
  } catch (err) {
    logger.error('AnalyticsService', 'Failed to load most-viewed documents — returning empty list', err);
    return [];
  }
}

export interface ITrendingTag {
  tag: string;
  count: number;
}

interface ITagsListItem {
  KhTags: string | null;
}

/**
 * FR-HOM-8 (Populars — Trending Tags): KhTags is a free-text, likely
 * comma-separated column — no tag taxonomy/index exists yet (out of scope
 * this sprint). Aggregation is real (client-side frequency count over live
 * KhTags values), just not backed by a proper taxonomy.
 */
export async function getTrendingTags(): Promise<ITrendingTag[]> {
  try {
    const sp = getSp();
    const items = await sp.web.lists
      .getByTitle(LIST_NAMES.knowledgeLibrary)
      .items.select('KhTags')
      .filter(`${FILES_ONLY_FILTER} and KhTags ne null`)<ITagsListItem[]>();

    const counts = new Map<string, number>();
    for (const item of items) {
      if (!item.KhTags) continue;
      for (const rawTag of item.KhTags.split(',')) {
        const tag = rawTag.trim();
        if (!tag) continue;
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }

    return Array.from(counts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, MAX_TRENDING_TAGS);
  } catch (err) {
    logger.error('AnalyticsService', 'Failed to load trending tags — returning empty list', err);
    return [];
  }
}
