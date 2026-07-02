import * as React from 'react';
import { cn } from '@utils/cn';

export interface IDropdownOption {
  label: string;
  value: string;
}

export interface IDropdownProps {
  options: IDropdownOption[];
  value?: string;
  placeholder?: string;
  onSelect: (value: string) => void;
  className?: string;
  'aria-label'?: string;
}

export const Dropdown: React.FC<IDropdownProps> = ({
  options,
  value,
  placeholder = 'Select…',
  onSelect,
  className,
  'aria-label': ariaLabel,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const selected = options.find((option) => option.value === value);

  React.useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleClickOutside = (event: MouseEvent): void => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const openList = (): void => {
    const currentIndex = options.findIndex((option) => option.value === value);
    setActiveIndex(currentIndex >= 0 ? currentIndex : 0);
    setIsOpen(true);
  };

  const commitSelection = (index: number): void => {
    const option = options[index];
    if (option) {
      onSelect(option.value);
    }
    setIsOpen(false);
  };

  const handleButtonKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openList();
    }
  };

  const handleListKeyDown = (event: React.KeyboardEvent<HTMLUListElement>): void => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, options.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      commitSelection(activeIndex);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={cn('kh-relative kh-inline-block', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        onClick={() => (isOpen ? setIsOpen(false) : openList())}
        onKeyDown={handleButtonKeyDown}
        className={cn(
          'kh-flex kh-h-10 kh-min-w-[10rem] kh-items-center kh-justify-between kh-gap-2 kh-rounded-md',
          'kh-border kh-border-border-300 kh-bg-white kh-px-3 kh-text-sm kh-text-ink-900',
          'kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600'
        )}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {isOpen ? (
        <ul
          role="listbox"
          tabIndex={-1}
          onKeyDown={handleListKeyDown}
          ref={(node) => node?.focus()}
          className="kh-absolute kh-z-10 kh-mt-1 kh-max-h-60 kh-w-full kh-min-w-[10rem] kh-overflow-auto kh-rounded-md kh-border kh-border-border-300 kh-bg-white kh-py-1 kh-shadow-elevated"
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              role="option"
              aria-selected={option.value === value}
              onClick={() => commitSelection(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={cn(
                'kh-cursor-pointer kh-px-3 kh-py-2 kh-text-sm kh-text-ink-900',
                index === activeIndex && 'kh-bg-surface-50',
                option.value === value && 'kh-font-medium'
              )}
            >
              {option.label}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default Dropdown;
