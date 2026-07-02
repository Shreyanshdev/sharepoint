import * as React from 'react';
import { Card } from '@ui/data-display/Card';
import { FileTypeIcon } from '@ui/data-display/FileTypeIcon';
import { Tag } from '@ui/inputs/Tag';
import { EmptyState } from '@ui/feedback/states/EmptyState';
import { Skeleton } from '@ui/feedback/states/Skeleton';
import { formatCount } from '@utils/formatCount';
import type { IDocumentSummary } from '@models/IDocument';
import type { ITrendingTag } from '@services/data/AnalyticsService';

export interface IPopularsProps {
  mostViewed: IDocumentSummary[];
  trendingTags: ITrendingTag[];
  loading: boolean;
}

/**
 * FR-HOM-8: "Most Viewed" ranked list + "Trending Tags" chips. No Figma pixel
 * reference exists for this section — built from the written requirement
 * with the existing Card/Tag primitives and navy/gold palette.
 */
export const Populars: React.FC<IPopularsProps> = ({ mostViewed, trendingTags, loading }) => (
  <section className="kh-grid kh-grid-cols-1 kh-gap-6 lg:kh-grid-cols-2">
    <Card className="kh-flex kh-flex-col kh-gap-4">
      <h2 className="kh-text-xl kh-font-semibold kh-text-navy-900">Most Viewed</h2>
      {loading ? (
        <Skeleton variant="list" count={5} />
      ) : mostViewed.length === 0 ? (
        <EmptyState title="No view data yet" description="Documents will rank here once viewed." />
      ) : (
        <ol className="kh-flex kh-flex-col kh-gap-3">
          {mostViewed.map((doc, index) => (
            <li key={doc.id} className="kh-flex kh-items-center kh-gap-3">
              <span className="kh-w-5 kh-text-sm kh-font-semibold kh-text-slate-400">{index + 1}</span>
              <FileTypeIcon type={doc.fileType} label={doc.fileType} />
              <span className="kh-flex-1 kh-truncate kh-text-sm kh-font-medium kh-text-navy-900">{doc.name}</span>
              <span className="kh-text-xs kh-text-ink-500">{formatCount(doc.viewCount ?? 0)} views</span>
            </li>
          ))}
        </ol>
      )}
    </Card>

    <Card className="kh-flex kh-flex-col kh-gap-4">
      <h2 className="kh-text-xl kh-font-semibold kh-text-navy-900">Trending Tags</h2>
      {loading ? (
        <Skeleton variant="list" count={3} />
      ) : trendingTags.length === 0 ? (
        <EmptyState title="No tags yet" description="Trending tags will appear as documents are tagged." />
      ) : (
        <div className="kh-flex kh-flex-wrap kh-gap-2">
          {trendingTags.map((trending) => (
            <Tag key={trending.tag} variant="tag">
              {trending.tag} · {trending.count}
            </Tag>
          ))}
        </div>
      )}
    </Card>
  </section>
);

export default Populars;
