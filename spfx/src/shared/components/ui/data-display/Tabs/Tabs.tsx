import * as React from 'react';
import { cn } from '@utils/cn';

export interface ITabItem {
  label: string;
  content: React.ReactNode;
}

export interface ITabsProps {
  tabs: ITabItem[];
  activeIndex: number;
  onChange: (index: number) => void;
  className?: string;
}

export const Tabs: React.FC<ITabsProps> = ({ tabs, activeIndex, onChange, className }) => {
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number): void => {
    onChange(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number): void => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab((index + 1) % tabs.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab((index - 1 + tabs.length) % tabs.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusTab(tabs.length - 1);
    }
  };

  return (
    <div className={cn(className)}>
      <div role="tablist" className="kh-flex kh-gap-2 kh-border-b kh-border-border-200">
        {tabs.map((tab, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={tab.label}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              role="tab"
              type="button"
              id={`kh-tab-${index}`}
              aria-selected={selected}
              aria-controls={`kh-tabpanel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                'kh-border-b-2 kh-px-4 kh-py-2 kh-text-sm kh-font-medium kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600',
                selected
                  ? 'kh-border-navy-900 kh-text-navy-900'
                  : 'kh-border-transparent kh-text-ink-500 hover:kh-text-navy-900'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`kh-tabpanel-${index}`}
          aria-labelledby={`kh-tab-${index}`}
          hidden={index !== activeIndex}
          className="kh-py-4"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
