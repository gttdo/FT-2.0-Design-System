import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma "Checkbox Group" (94:237), "Radio Group" (94:251), "Chip Group" (94:261): a group
// label above a stack/row of the corresponding atoms. Compositions — pass the atoms as children.

export interface GroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Group label (rendered as an overline above the items). */
  label?: ReactNode;
  children?: ReactNode;
}

const labelCls = 'text-label-small uppercase tracking-wide text-fg-secondary';

function makeGroup(role: 'group' | 'radiogroup', itemsCls: string, display: string) {
  return forwardRef<HTMLDivElement, GroupProps>(function Group(
    { label, children, className, ...rest },
    ref,
  ) {
    const labelId = useId();
    return (
      <div
        ref={ref}
        role={role}
        aria-labelledby={label ? labelId : undefined}
        className={cx('flex flex-col gap-3 font-sans', className)}
        {...rest}
      >
        {label ? (
          <span id={labelId} className={labelCls}>
            {label}
          </span>
        ) : null}
        <div className={cx(display, itemsCls)}>{children}</div>
      </div>
    );
  });
}

/** Vertical group of Checkboxes with a label. */
export const CheckboxGroup = makeGroup('group', 'gap-3', 'flex flex-col');
CheckboxGroup.displayName = 'CheckboxGroup';

/** Vertical group of Radios with a label (role="radiogroup"). */
export const RadioGroup = makeGroup('radiogroup', 'gap-3', 'flex flex-col');
RadioGroup.displayName = 'RadioGroup';

/** Horizontal, wrapping group of Chips with a label. */
export const ChipGroup = makeGroup('group', 'gap-2', 'flex flex-wrap');
ChipGroup.displayName = 'ChipGroup';
