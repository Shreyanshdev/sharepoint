import * as React from 'react';
import { useAdminMode } from '@shared/cms/adminMode';
import { Toggle } from '@shared/components/ui/inputs/Toggle';

/** FR-AM-1/2: step 1 of two-step activation — toggling this sets isAdminMode via the bridge. */
export const AdminModeToggle: React.FC = () => {
  const { isAdminMode, toggleAdminMode } = useAdminMode();

  return (
    <label className="kh-inline-flex kh-items-center kh-gap-2 kh-text-xs kh-text-white">
      <Toggle checked={isAdminMode} onChange={toggleAdminMode} label="Admin Mode" />
      Admin Mode
    </label>
  );
};

export default AdminModeToggle;
