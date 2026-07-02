import * as React from 'react';
import { cn } from '@utils/cn';

export interface ITooltipProps {
  label: string;
  children: React.ReactElement;
  className?: string;
}

let idCounter = 0;

export const Tooltip: React.FC<ITooltipProps> = ({ label, children, className }) => {
  const idRef = React.useRef<string>();
  if (!idRef.current) {
    idCounter += 1;
    idRef.current = `kh-tooltip-${idCounter}`;
  }
  const tooltipId = idRef.current;

  return (
    <span className={cn('kh-group kh-relative kh-inline-flex', className)}>
      {React.cloneElement(children, { 'aria-describedby': tooltipId })}
      <span
        id={tooltipId}
        role="tooltip"
        className={cn(
          'kh-pointer-events-none kh-absolute kh-bottom-full kh-left-1/2 kh-z-10 kh-mb-2 -kh-translate-x-1/2',
          'kh-whitespace-nowrap kh-rounded-md kh-bg-navy-900 kh-px-2 kh-py-1 kh-text-xs kh-text-white',
          'kh-opacity-0 kh-transition-opacity group-hover:kh-opacity-100 group-focus-within:kh-opacity-100'
        )}
      >
        {label}
      </span>
    </span>
  );
};

export default Tooltip;
