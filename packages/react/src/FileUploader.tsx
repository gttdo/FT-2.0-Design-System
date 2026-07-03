import { forwardRef, useState, type LabelHTMLAttributes } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "File Uploader" (node 96:258). A dashed drop zone with an accent icon badge,
// a primary prompt and a hint. Click or drag-and-drop; wraps a visually hidden file input. Tokens only.

export interface FileUploaderProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'onDrop'> {
  /** Primary prompt line. */
  label?: string;
  /** Secondary hint (accepted types / size). */
  hint?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles?: (files: File[]) => void;
}

const UploadGlyph = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 16V4m0 0 4 4m-4-4-4 4M5 20h14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FileUploader = forwardRef<HTMLLabelElement, FileUploaderProps>(function FileUploader(
  {
    label = 'Drag & drop, or browse',
    hint = 'PNG, JPG, or PDF',
    accept,
    multiple = false,
    disabled = false,
    onFiles,
    className,
    ...rest
  },
  ref,
) {
  const [over, setOver] = useState(false);
  const emit = (list: FileList | null) => {
    if (list && list.length) onFiles?.(Array.from(list));
  };

  // A <label> is the accessible drop zone: clicking it opens the picker natively, and its focusable
  // input carries the accessible name and keyboard activation — no nested-interactive button wrapper.
  return (
    <label
      ref={ref}
      className={cx(
        'flex flex-col items-center gap-2 rounded-md bg-surface px-5 py-8 text-center font-sans transition-colors focus-within:shadow-[inset_0_0_0_2px_var(--ft-accent-default)]',
        disabled
          ? 'cursor-not-allowed opacity-60 shadow-[inset_0_0_0_1px_var(--ft-border-subtle)]'
          : cx(
              'cursor-pointer',
              over
                ? 'shadow-[inset_0_0_0_2px_var(--ft-accent-default)]'
                : 'shadow-[inset_0_0_0_1px_var(--ft-border-strong)]',
            ),
        className,
      )}
      onDragOver={(e) => {
        if (disabled) return;
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        if (disabled) return;
        e.preventDefault();
        setOver(false);
        emit(e.dataTransfer.files);
      }}
      {...rest}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-subtle text-accent">
        <UploadGlyph />
      </span>
      <span className="text-body-medium font-medium text-fg">{label}</span>
      <span className="text-body-small text-fg-tertiary">{hint}</span>
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        aria-label={label}
        className="sr-only"
        onChange={(e) => emit(e.target.files)}
      />
    </label>
  );
});
