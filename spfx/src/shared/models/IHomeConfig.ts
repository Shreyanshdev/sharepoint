import type { IQuickLink } from './IQuickLink';

export interface IHomeConfig {
  /** Yellow highlighted phrase above the main title (Figma: "Welcome to"). */
  heroHighlightText: string;
  heroTitle: string;
  heroDescription: string;
  heroBackgroundUrl?: string;
  execSignatureName?: string;
  execSignatureTitle?: string;
  execSignaturePhotoUrl?: string;
  execSignatureImageUrl?: string;
  featuredVideoTitle: string;
  featuredVideoMeta: string;
  featuredVideoUrl?: string;
  featuredVideoThumbnailUrl?: string;
  quickLinks: IQuickLink[];
  smeFinderCtaLabel: string;
  /** FR-HOM-7 curated LibraryPreview picks; falls back to KhIsPinned+Modified auto-selection when absent/empty. */
  featuredDocumentIds?: number[];
}
