import * as React from 'react';
import { Card } from '@ui/data-display/Card';
import { Carousel } from '@ui/data-display/Carousel';
import { FileTypeIcon } from '@ui/data-display/FileTypeIcon';
import { Button } from '@ui/inputs/Button';
import { EmptyState } from '@ui/feedback/states/EmptyState';
import { Skeleton } from '@ui/feedback/states/Skeleton';
import type { IDocumentSummary } from '@models/IDocument';

export interface ILibraryPreviewProps {
  documents: IDocumentSummary[];
  loading: boolean;
}

const MODIFIED_FORMATTER = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });

/** FR-HOM-7 — Carousel.png doc-card pattern: title, meta line, "VIEW FILE" pill. */
const DocumentCard: React.FC<{ document: IDocumentSummary }> = ({ document }) => (
  <Card className="kh-flex kh-h-full kh-flex-col kh-gap-3">
    <FileTypeIcon type={document.fileType} label={document.fileType} />
    <h4 className="kh-text-base kh-font-semibold kh-text-navy-900">{document.name}</h4>
    <p className="kh-text-xs kh-text-ink-500">
      {MODIFIED_FORMATTER.format(new Date(document.modified))} · {document.fileType.toUpperCase()}
    </p>
    <Button
      variant="outline"
      size="small"
      className="kh-w-fit"
      onClick={() => window.open(document.url, '_blank', 'noopener')}
    >
      <span aria-hidden="true">◎</span> VIEW FILE
    </Button>
  </Card>
);

/** FR-HOM-7: curated (config.featuredDocumentIds) or auto-selected (KhIsPinned+Modified) library docs. */
export const LibraryPreview: React.FC<ILibraryPreviewProps> = ({ documents, loading }) => (
  <section className="kh-flex kh-flex-col kh-gap-4">
    <h2 className="kh-text-xl kh-font-semibold kh-text-navy-900">Library Preview</h2>

    {loading ? (
      <Skeleton variant="grid" count={3} />
    ) : documents.length === 0 ? (
      <EmptyState title="No documents yet" description="Featured documents will appear here once published." />
    ) : (
      <Carousel aria-label="Library preview documents">
        {documents.map((document) => (
          <DocumentCard key={document.id} document={document} />
        ))}
      </Carousel>
    )}
  </section>
);

export default LibraryPreview;
