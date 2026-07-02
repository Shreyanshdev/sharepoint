/** SharePoint list/library titles (provisioned by provisioning/0X-*.ps1) — single source, never inline a literal elsewhere. */
export const LIST_NAMES = {
  knowledgeLibrary: 'KnowledgeLibrary',
  events: 'KhEvents',
  documentComments: 'KhDocumentComments',
  documentRatings: 'KhDocumentRatings',
  activityLog: 'KhActivityLog',
  smeDirectory: 'KhSmeDirectory',
  chromeConfig: 'KhChromeConfig',
  homeConfig: 'KhHomeConfig',
  libraryConfig: 'KhLibraryConfig',
  smeConfig: 'KhSmeConfig',
  insightConfig: 'KhInsightConfig',
} as const;
