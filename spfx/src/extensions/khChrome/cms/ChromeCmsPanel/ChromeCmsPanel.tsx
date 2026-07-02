import * as React from 'react';
import { SlideOverPanel } from '@shared/components/ui/overlays/SlideOverPanel';
import { Input } from '@shared/components/ui/inputs/Input';
import { Button } from '@shared/components/ui/inputs/Button';
import { PermissionGate } from '@composite/PermissionGate';
import { getChromeConfig, saveChromeConfig } from '@services/config/HeaderConfigService';
import { logger } from '@services/integration/logger';
import { DEFAULT_CHROME_CONFIG } from '@constants/navigation';
import type { IChromeConfig } from '@models/IChromeConfig';

export interface IChromeCmsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (config: IChromeConfig) => void;
}

/**
 * FR-CMS-* entry point for Chrome (Owner-only; per-page Edit buttons under
 * Admin Mode — FR-AM-1 step 2). Full field-registry-driven CMS shell arrives
 * in S10; this is the real, working per-page panel Sprint 3's DoD calls for.
 */
export const ChromeCmsPanel: React.FC<IChromeCmsPanelProps> = ({ isOpen, onClose, onSaved }) => {
  const [draft, setDraft] = React.useState<IChromeConfig>(DEFAULT_CHROME_CONFIG);
  const [isSaving, setIsSaving] = React.useState(false);
  const [error, setError] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    if (!isOpen) return;
    getChromeConfig().then(setDraft);
  }, [isOpen]);

  const handleSave = async (): Promise<void> => {
    setIsSaving(true);
    setError(undefined);
    try {
      await saveChromeConfig(draft);
      onSaved(draft);
      onClose();
    } catch (err) {
      logger.error('ChromeCmsPanel', 'Failed to save KhChromeConfig', err);
      setError('Could not save changes. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PermissionGate can="cms.edit">
      <SlideOverPanel isOpen={isOpen} onClose={onClose} title="Edit Chrome">
        <div className="kh-flex kh-flex-col kh-gap-4">
          <Input
            label="Site title"
            value={draft.siteTitle}
            onChange={(e) => setDraft({ ...draft, siteTitle: e.target.value })}
          />
          <Input
            label="Classification label"
            value={draft.classificationLabel}
            onChange={(e) => setDraft({ ...draft, classificationLabel: e.target.value })}
          />
          <Input
            label="Footer copyright"
            value={draft.footerCopyright}
            onChange={(e) => setDraft({ ...draft, footerCopyright: e.target.value })}
          />
          <Input
            label="Logo URL (optional — overrides bundled logo)"
            value={draft.logoUrl ?? ''}
            onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value || undefined })}
          />
          <Input
            label="Header background URL (optional)"
            value={draft.headerBackgroundUrl ?? ''}
            onChange={(e) => setDraft({ ...draft, headerBackgroundUrl: e.target.value || undefined })}
          />
          {error ? (
            <span role="alert" className="kh-text-xs kh-text-magenta-500">
              {error}
            </span>
          ) : null}
          <div className="kh-flex kh-gap-3">
            <Button variant="primary" onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Saving…' : 'Save'}
            </Button>
            <Button variant="outline" onClick={onClose} disabled={isSaving}>
              Cancel
            </Button>
          </div>
        </div>
      </SlideOverPanel>
    </PermissionGate>
  );
};

export default ChromeCmsPanel;
