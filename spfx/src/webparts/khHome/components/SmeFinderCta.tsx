import * as React from 'react';
import { Card } from '@ui/data-display/Card';
import { Button } from '@ui/inputs/Button';
import { resolveNavUrl } from '@utils/resolveNavUrl';
import type { IHomeConfig } from '@models/IHomeConfig';

export interface ISmeFinderCtaProps {
  config: IHomeConfig;
  webAbsoluteUrl: string;
}

/**
 * FR-HOM-10: single CTA card linking to /sme-finder. No Figma pixel reference
 * exists for this section — built from the written requirement.
 */
export const SmeFinderCta: React.FC<ISmeFinderCtaProps> = ({ config, webAbsoluteUrl }) => (
  <Card className="kh-flex kh-flex-col kh-items-center kh-gap-4 kh-bg-navy-900 kh-p-8 kh-text-center kh-text-white">
    <h2 className="kh-text-xl kh-font-semibold">Need help from an expert?</h2>
    <Button
      variant="outline"
      onClick={() => window.open(resolveNavUrl('/sme-finder', webAbsoluteUrl), '_self')}
      className="kh-border-white/40 kh-bg-white/10 kh-text-white hover:kh-bg-white/20"
    >
      {config.smeFinderCtaLabel}
    </Button>
  </Card>
);

export default SmeFinderCta;
