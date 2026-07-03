import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx.js';

// Mirrors Figma component "Data Table" (node 133:146). A bordered surface table with a raised header
// row and divided body rows. Cell content is arbitrary (amounts, badges, …). Tokens only.

export interface DataTableColumn {
  key: string;
  header: ReactNode;
  align?: 'start' | 'end';
}

export interface DataTableProps extends Omit<HTMLAttributes<HTMLTableElement>, 'children'> {
  columns: DataTableColumn[];
  rows: Array<{ id: string } & Record<string, ReactNode>>;
  caption?: ReactNode;
}

export const DataTable = forwardRef<HTMLTableElement, DataTableProps>(function DataTable(
  { columns, rows, caption, className, ...rest },
  ref,
) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-surface font-sans">
      <table
        ref={ref}
        className={cx('w-full border-collapse text-body-small', className)}
        {...rest}
      >
        {caption != null ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="bg-surface-raised">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cx(
                  'whitespace-nowrap px-4 py-3 font-medium text-fg-secondary',
                  col.align === 'end' ? 'text-right' : 'text-left',
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-line-subtle">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cx(
                    'px-4 py-3 text-fg',
                    col.align === 'end' ? 'text-right tabular-nums' : 'text-left',
                  )}
                >
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
