import { forwardRef, useId, type FormHTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Form" (node 153:382). A surface card wrapping a titled <form>: a heading +
// description, the fields (children) and a trailing actions row. Tokens only.

export interface FormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  /** Actions row (buttons), right-aligned below the fields. */
  footer?: ReactNode;
}

export const Form = forwardRef<HTMLFormElement, FormProps>(function Form(
  { title, description, footer, className, children, ...rest },
  ref,
) {
  const titleId = useId();
  return (
    <form
      ref={ref}
      aria-labelledby={title ? titleId : undefined}
      className={cx(
        'flex flex-col gap-4 rounded-lg border border-line bg-surface p-5 font-sans',
        className,
      )}
      {...rest}
    >
      {title != null || description != null ? (
        <div className="flex flex-col gap-0.5">
          {title != null ? (
            <h2 id={titleId} className="text-heading-h4 font-heading-h4 text-fg">
              {title}
            </h2>
          ) : null}
          {description != null ? (
            <p className="text-body-medium text-fg-secondary">{description}</p>
          ) : null}
        </div>
      ) : null}
      {children}
      {footer != null ? <div className="flex justify-end gap-2 pt-2">{footer}</div> : null}
    </form>
  );
});
