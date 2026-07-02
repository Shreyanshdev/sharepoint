import * as React from 'react';
import type { WebPartContext } from '@microsoft/sp-webpart-base';
import { KhRoot } from '@shared/components/KhRoot';
import { AppProvider, useAppContext } from '@context/AppContext';
import { HOME_MAX_WIDTH_CLASS } from '@constants/home';
import { resolveNavUrl } from '@utils/resolveNavUrl';
import { useHomeData } from '../hooks/useHomeData';
import { Hero, getHeroBackgroundStyle } from './Hero';
import { FeaturedVideo } from './FeaturedVideo';
import { QuickLinks } from './QuickLinks';
import { UpcomingEvents } from './UpcomingEvents';
import { AddEventModal } from './AddEventModal';
import { LibraryPreview } from './LibraryPreview';
import { Populars } from './Populars';
import { TopExperts } from './TopExperts';
import { SmeFinderCta } from './SmeFinderCta';

export interface IHomeAppProps {
  context: WebPartContext;
}

/**
 * Figma Homepage composite layout:
 *  - Full-width hero band (text left, featured video right)
 *  - White panel with rounded top overlapping hero (Quick Links | Events)
 *  - Remaining sections on white background
 */
const HomeContent: React.FC = () => {
  const { spfxContext } = useAppContext();
  const webAbsoluteUrl = spfxContext.pageContext.web.absoluteUrl;
  const { config, events, featuredDocuments, mostViewed, trendingTags, experts, loading, addEvent } =
    useHomeData();
  const [isAddEventOpen, setIsAddEventOpen] = React.useState(false);

  return (
    <div className="kh-relative kh-w-full kh-overflow-x-hidden kh-bg-white">
      {/* Hero band — full bleed navy + background image */}
      <section className="kh-relative kh-w-full kh-bg-navy-950" style={getHeroBackgroundStyle(config)}>
        <div className={`kh-mx-auto kh-px-6 kh-pb-20 kh-pt-8 md:kh-px-10 lg:kh-px-12 ${HOME_MAX_WIDTH_CLASS}`}>
          <div className="kh-grid kh-grid-cols-1 kh-items-center kh-gap-10 xl:kh-grid-cols-12 xl:kh-gap-8">
            <div className="xl:kh-col-span-7">
              <Hero config={config} />
            </div>
            <div className="xl:kh-col-span-5 xl:kh-justify-self-end xl:kh-pt-4">
              <FeaturedVideo config={config} />
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping white content panel — Figma rounded top + Quick Links | Events */}
      <section className="kh-relative kh-z-10 kh--mt-14 kh-rounded-t-[40px] kh-bg-white kh-px-6 kh-py-10 md:kh-px-10 lg:kh-px-12">
        <div className={`kh-mx-auto ${HOME_MAX_WIDTH_CLASS}`}>
          <div className="kh-grid kh-grid-cols-1 kh-gap-12 xl:kh-grid-cols-2 xl:kh-gap-10">
            <QuickLinks quickLinks={config.quickLinks} webAbsoluteUrl={webAbsoluteUrl} />
            <UpcomingEvents
              events={events}
              loading={loading}
              onAddEventClick={() => setIsAddEventOpen(true)}
              seeAllUrl={resolveNavUrl('/library', webAbsoluteUrl)}
            />
          </div>
        </div>
      </section>

      {/* Lower sections */}
      <div className="kh-bg-white kh-px-6 kh-pb-16 kh-pt-4 md:kh-px-10 lg:kh-px-12">
        <div className={`kh-mx-auto kh-flex kh-flex-col kh-gap-16 ${HOME_MAX_WIDTH_CLASS}`}>
          <LibraryPreview documents={featuredDocuments} loading={loading} />
          <Populars mostViewed={mostViewed} trendingTags={trendingTags} loading={loading} />
          <TopExperts experts={experts} loading={loading} />
          <SmeFinderCta config={config} webAbsoluteUrl={webAbsoluteUrl} />
        </div>
      </div>

      <AddEventModal isOpen={isAddEventOpen} onClose={() => setIsAddEventOpen(false)} onCreated={addEvent} />
    </div>
  );
};

export const HomeApp: React.FC<IHomeAppProps> = ({ context }) => (
  <AppProvider context={context}>
    <KhRoot className="kh-bg-white">
      <HomeContent />
    </KhRoot>
  </AppProvider>
);

export default HomeApp;
