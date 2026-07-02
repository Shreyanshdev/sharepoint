import * as React from 'react';
import { Card } from '@ui/data-display/Card';
import { Avatar } from '@ui/data-display/Avatar';
import { Tabs } from '@ui/data-display/Tabs';
import { Pagination } from '@ui/data-display/Pagination';
import { Button } from '@ui/inputs/Button';
import { EmptyState } from '@ui/feedback/states/EmptyState';
import { Skeleton } from '@ui/feedback/states/Skeleton';
import type { ISmeProfile } from '@models/ISmeProfile';

export interface ITopExpertsProps {
  experts: ISmeProfile[];
  loading: boolean;
}

const PAGE_SIZE = 4;

function teamsChatUrl(mail: string): string {
  return `https://teams.microsoft.com/l/chat/0/0?users=${encodeURIComponent(mail)}`;
}

const ExpertCard: React.FC<{ expert: ISmeProfile }> = ({ expert }) => (
  <Card className="kh-flex kh-flex-col kh-items-center kh-gap-3 kh-p-5 kh-text-center">
    <Avatar name={expert.displayName} src={expert.photoUrl} size="lg" />
    <div>
      <p className="kh-text-sm kh-font-semibold kh-text-navy-900">{expert.displayName}</p>
      {expert.jobTitle ? <p className="kh-text-xs kh-text-ink-500">{expert.jobTitle}</p> : null}
    </div>
    <div className="kh-flex kh-gap-2">
      {expert.mail ? (
        <>
          <Button variant="outline" size="small" onClick={() => window.open(`mailto:${expert.mail}`, '_self')}>
            Email
          </Button>
          <Button variant="outline" size="small" onClick={() => window.open(teamsChatUrl(expert.mail as string), '_blank', 'noopener')}>
            Teams
          </Button>
        </>
      ) : null}
    </div>
  </Card>
);

/**
 * FR-HOM-9: capability tabs filtering ISmeProfile[]. Real capability grouping
 * has no data source yet (Graph users don't carry a capability taxonomy, and
 * KhSmeDirectory curation is S8 scope) — SmeService buckets every profile
 * into a single "All Capabilities" group, so only one tab renders today. The
 * Tabs primitive is still wired so a real capability source can add tabs
 * later without a UI rewrite.
 */
export const TopExperts: React.FC<ITopExpertsProps> = ({ experts, loading }) => {
  const capabilities = React.useMemo(() => {
    const set = new Set(experts.map((expert) => expert.capability ?? 'All Capabilities'));
    return Array.from(set);
  }, [experts]);

  const [activeTab, setActiveTab] = React.useState(0);
  const [page, setPage] = React.useState(1);

  const activeCapability = capabilities[activeTab];
  const filtered = experts.filter((expert) => (expert.capability ?? 'All Capabilities') === activeCapability);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const tabs = capabilities.map((capability) => ({
    label: capability,
    content: (
      <div className="kh-grid kh-grid-cols-2 kh-gap-4 md:kh-grid-cols-4">
        {paged.map((expert) => (
          <ExpertCard key={expert.id} expert={expert} />
        ))}
      </div>
    ),
  }));

  return (
    <section className="kh-flex kh-flex-col kh-gap-4">
      <h2 className="kh-text-xl kh-font-semibold kh-text-navy-900">Top Experts</h2>

      {loading ? (
        <Skeleton variant="grid" count={4} />
      ) : experts.length === 0 ? (
        <EmptyState title="No experts found" description="Expert profiles will appear here once synced." />
      ) : (
        <>
          <Tabs
            tabs={tabs}
            activeIndex={activeTab}
            onChange={(index) => {
              setActiveTab(index);
              setPage(1);
            }}
          />
          {totalPages > 1 ? (
            <Pagination current={page} total={totalPages} onChange={setPage} variant="numbered" className="kh-justify-center" />
          ) : null}
        </>
      )}
    </section>
  );
};

export default TopExperts;
