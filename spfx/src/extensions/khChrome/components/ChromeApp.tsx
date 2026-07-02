import * as React from 'react';
import { AppProvider } from '@context/AppContext';
import { KhRoot } from '@shared/components/KhRoot';
import { initSp, initGraph, type KhSpfxContext } from '@services/integration/spfi';
import { TopChrome } from './TopChrome';
import { BottomChrome } from './BottomChrome';
import { getChromeConfig } from '@services/config/HeaderConfigService';
import { DEFAULT_CHROME_CONFIG } from '@constants/navigation';
import type { IChromeConfig } from '@models/IChromeConfig';

export interface IChromeAppProps {
  context: KhSpfxContext;
  region: 'top' | 'bottom';
}

/**
 * Footer region — loads KhChromeConfig inside AppProvider so PnPjs is bound
 * before getChromeConfig() runs (ChromeApp's outer useEffect ran too early).
 */
const BottomChromeWithConfig: React.FC = () => {
  const [config, setConfig] = React.useState<IChromeConfig>(DEFAULT_CHROME_CONFIG);

  React.useEffect(() => {
    let cancelled = false;
    getChromeConfig().then((loaded) => {
      if (!cancelled) setConfig(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <BottomChrome footerCopyright={config.footerCopyright} footerLinks={config.footerLinks} />
  );
};

/**
 * khChrome's React root — one <AppProvider> per placeholder region (Top/Bottom
 * are separate DOM mounts, per SPFx's PlaceholderProvider).
 */
export const ChromeApp: React.FC<IChromeAppProps> = ({ context, region }) => {
  // Bind PnPjs before any child useEffect — top placeholder's TopChrome fetches
  // config on mount; AppProvider also inits (shared singleton for Home web part).
  initSp(context);
  initGraph(context);

  return (
    <AppProvider context={context}>
      <KhRoot data-kh-chrome-region={region}>{region === 'top' ? <TopChrome /> : <BottomChromeWithConfig />}</KhRoot>
    </AppProvider>
  );
};

export default ChromeApp;
