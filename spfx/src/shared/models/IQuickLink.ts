export type QuickLinkColor = 'purple' | 'blue' | 'magenta' | 'orange';

export interface IQuickLink {
  id: string;
  label: string;
  color: QuickLinkColor;
  fileCount: number;
  url: string;
  /** Optional tile background texture (CMS / bundled PNG). */
  imageUrl?: string;
}
