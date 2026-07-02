import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { getSp } from '@services/integration/spfi';
import { logger } from '@services/integration/logger';
import { LIST_NAMES } from '@constants/lists';
import { MAX_LIBRARY_PREVIEW_DOCS } from '@constants/home';
import type { IDocumentSummary } from '@models/IDocument';
import type { IHomeConfig } from '@models/IHomeConfig';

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

/** FR-HOM-6: files-only filter — the standard SharePoint REST predicate excluding folders. */
const FILES_ONLY_FILTER = 'FSObjType eq 0';

const SELECT_FIELDS = ['Id', 'FileLeafRef', 'FileRef', 'KhDocType', 'Modified', 'KhViewCount'];

/**
 * FR-HOM-7: LibraryPreview documents — curated via config.featuredDocumentIds
 * when present, else an auto-selection proxy.
 *
 * KhFeatured column does not exist yet on KnowledgeLibrary (only KhCategory,
 * KhMarket, KhDocType, KhViewCount, KhDownloadCount, KhAverageRating,
 * KhIsPinned, KhTags are provisioned — see provisioning/02-knowledge-library.ps1).
 * Until a real KhFeatured boolean is provisioned, KhIsPinned desc + Modified desc
 * is used as the "auto-featured" signal.
 */
export async function getFeaturedDocuments(config: IHomeConfig): Promise<IDocumentSummary[]> {
  try {
    const sp = getSp();
    const list = sp.web.lists.getByTitle(LIST_NAMES.knowledgeLibrary);

    if (config.featuredDocumentIds && config.featuredDocumentIds.length > 0) {
      const ids = config.featuredDocumentIds.slice(0, MAX_LIBRARY_PREVIEW_DOCS);
      const results = await Promise.all(
        ids.map((id) =>
          list.items
            .getById(id)
            .select(...SELECT_FIELDS)<ILibraryListItem>()
            .catch(() => undefined)
        )
      );
      return results.filter((item): item is ILibraryListItem => Boolean(item)).map(toDocumentSummary);
    }

    const items = await list.items
      .select(...SELECT_FIELDS)
      .filter(FILES_ONLY_FILTER)
      .orderBy('KhIsPinned', false)
      .orderBy('Modified', false)
      .top(MAX_LIBRARY_PREVIEW_DOCS)<ILibraryListItem[]>();

    return items.map(toDocumentSummary);
  } catch (err) {
    logger.error('DocumentService', 'Failed to load featured documents — returning empty list', err);
    return [];
  }
}
