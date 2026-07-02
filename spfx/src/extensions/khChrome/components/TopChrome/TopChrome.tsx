import * as React from 'react';
import { useAppContext } from '@context/AppContext';
import { useCan } from '@hooks/useCan';
import { useAdminMode } from '@shared/cms/adminMode';
import { getChromeConfig } from '@services/config/HeaderConfigService';
import { resolveNavUrl } from '@utils/resolveNavUrl';
import { DEFAULT_CHROME_CONFIG } from '@constants/navigation';
import { HeaderBanner } from '../HeaderBanner';
import { MobileNavDrawer } from '../MobileNavDrawer';
import { ChromeCmsPanel } from '../../cms/ChromeCmsPanel';
import type { IChromeConfig } from '@models/IChromeConfig';
import type { INavItem } from '@models/INavItem';

function withActiveState(navItems: INavItem[], currentPath: string): INavItem[] {
  return navItems.map((item) => ({
    ...item,
    isActive: item.url !== '/' ? currentPath.toLowerCase().indexOf(item.url.toLowerCase()) !== -1 : currentPath === '/' || /home\.aspx$/i.test(currentPath),
  }));
}

/**
 * Chrome root — Figma navy banner (140 px) + mobile drawer. No secondary
 * Confidential/title bar here — SharePoint's own site chrome already shows
 * classification (FR-CHR-3 dropped from custom chrome per product decision).
 */
export const TopChrome: React.FC = () => {
  const { spfxContext } = useAppContext();
  const { can: canEditChrome } = useCan('cms.edit');
  const { isAdminMode, toggleAdminMode } = useAdminMode();
  const [config, setConfig] = React.useState<IChromeConfig>(DEFAULT_CHROME_CONFIG);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  const [isCmsPanelOpen, setIsCmsPanelOpen] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    getChromeConfig().then((loaded) => {
      if (!cancelled) setConfig(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const webAbsoluteUrl = spfxContext.pageContext.web.absoluteUrl;
  const currentPath = spfxContext.pageContext.site.serverRequestPath || '/';

  const navItems = withActiveState(config.navItems, currentPath).map((item) => ({
    ...item,
    url: resolveNavUrl(item.url, webAbsoluteUrl),
  }));

  return (
    <>
      <HeaderBanner
        siteTitle={config.siteTitle}
        logoUrl={config.logoUrl}
        headerBackgroundUrl={config.headerBackgroundUrl}
        navItems={navItems}
        showEdit={canEditChrome}
        onEditClick={toggleAdminMode}
        webAbsoluteUrl={webAbsoluteUrl}
        onHamburgerClick={() => setIsDrawerOpen(true)}
      />
      <MobileNavDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        navItems={navItems}
        showEdit={canEditChrome}
        onEditClick={toggleAdminMode}
      />
      {isAdminMode && canEditChrome && (
        <button
          type="button"
          onClick={() => setIsCmsPanelOpen(true)}
          className="kh-fixed kh-bottom-6 kh-right-6 kh-z-40 kh-rounded-pill kh-bg-navy-900 kh-px-4 kh-py-2 kh-text-sm kh-font-medium kh-text-white kh-shadow-elevated"
        >
          Edit Chrome
        </button>
      )}
      <ChromeCmsPanel
        isOpen={isCmsPanelOpen}
        onClose={() => setIsCmsPanelOpen(false)}
        onSaved={setConfig}
      />
    </>
  );
};

export default TopChrome;
