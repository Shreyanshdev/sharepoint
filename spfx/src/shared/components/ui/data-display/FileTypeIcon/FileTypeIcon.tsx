import * as React from 'react';
import { cn } from '@utils/cn';
import { fileTypeColors, colors } from '@theme/tokens';

export type FileType =
  | 'word'
  | 'excel'
  | 'powerpoint'
  | 'pdf'
  | 'onenote'
  | 'visio'
  | 'image'
  | 'video'
  | 'folder'
  | 'generic';

export interface IFileTypeIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  type: FileType;
  label?: string;
}

const ABBREVIATIONS: Record<FileType, string> = {
  word: 'DOC',
  excel: 'XLS',
  powerpoint: 'PPT',
  pdf: 'PDF',
  onenote: 'ONE',
  visio: 'VSD',
  image: 'IMG',
  video: 'VID',
  folder: 'DIR',
  generic: 'FILE',
};

/** visio/image/video have no design-tokens.json entry yet; reuse existing token hexes (not invented) until DS adds them. */
const EXTRA_COLORS: Partial<Record<FileType, string>> = {
  visio: colors.purple['700'],
  image: colors.cyan['400'],
  video: colors.orange['600'],
};

export const FileTypeIcon = React.forwardRef<HTMLSpanElement, IFileTypeIconProps>(
  ({ type, label, className, style, ...rest }, ref) => {
    const backgroundColor =
      (fileTypeColors as Partial<Record<FileType, string>>)[type] ?? EXTRA_COLORS[type] ?? fileTypeColors.generic;

    return (
      <span className="kh-inline-flex kh-items-center kh-gap-2">
        <span
          ref={ref}
          aria-hidden="true"
          style={{ ...style, backgroundColor }}
          className={cn(
            'kh-inline-flex kh-h-10 kh-w-10 kh-items-center kh-justify-center kh-rounded-md kh-text-[10px] kh-font-bold kh-text-white',
            className
          )}
          {...rest}
        >
          {ABBREVIATIONS[type]}
        </span>
        {label ? <span className="kh-sr-only">{label}</span> : null}
      </span>
    );
  }
);
FileTypeIcon.displayName = 'FileTypeIcon';

export default FileTypeIcon;
