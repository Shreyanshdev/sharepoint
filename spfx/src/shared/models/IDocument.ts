import type { FileType } from '@ui/data-display/FileTypeIcon';

/** Library document surface shape (full shape lands in S5) — Home only needs this read-only subset. */
export interface IDocumentSummary {
  id: number;
  name: string;
  url: string;
  fileType: FileType;
  category?: string;
  modified: string;
  viewCount?: number;
  thumbnailUrl?: string;
}
