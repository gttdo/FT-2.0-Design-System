import { LitElement, html, css, nothing } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

// Mirrors the React DataTable and Figma component "Data Table" (node 133:146). A bordered surface table
// with a raised header row and divided body rows. Columns and rows are supplied via properties; cell
// values are HTML markup strings so consumers can embed badges/amounts. Compiled shadow-DOM.

export interface FtDataTableColumn {
  key: string;
  header: string;
  align?: 'start' | 'end';
}

export class FtDataTable extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .wrap {
      overflow-x: auto;
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: var(--ft-font-size-body-small);
    }
    thead tr {
      background: var(--ft-bg-surface-raised);
    }
    th {
      padding: var(--ft-space-3) var(--ft-space-4);
      font-weight: 500;
      color: var(--ft-text-secondary);
      white-space: nowrap;
    }
    td {
      padding: var(--ft-space-3) var(--ft-space-4);
      color: var(--ft-text-primary);
    }
    tbody tr {
      border-top: 1px solid var(--ft-border-subtle);
    }
    .start {
      text-align: left;
    }
    .end {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
  `;

  static override properties = {
    columns: { attribute: false },
    rows: { attribute: false },
    caption: { type: String },
  };
  declare columns: FtDataTableColumn[];
  declare rows: Array<{ id: string } & Record<string, string>>;
  declare caption?: string;

  constructor() {
    super();
    this.columns = [];
    this.rows = [];
  }

  override render() {
    return html`<div class="wrap">
      <table>
        ${
          this.caption
            ? html`<caption style="position:absolute;left:-9999px">
                ${this.caption}
              </caption>`
            : nothing
        }
        <thead>
          <tr>
            ${this.columns.map(
              (col) =>
                html`<th scope="col" class=${col.align === 'end' ? 'end' : 'start'}>
                  ${col.header}
                </th>`,
            )}
          </tr>
        </thead>
        <tbody>
          ${this.rows.map(
            (row) =>
              html`<tr>
                ${this.columns.map(
                  (col) =>
                    html`<td class=${col.align === 'end' ? 'end' : 'start'}>
                      ${unsafeHTML(row[col.key] ?? '')}
                    </td>`,
                )}
              </tr>`,
          )}
        </tbody>
      </table>
    </div>`;
  }
}

if (!customElements.get('ft-data-table')) customElements.define('ft-data-table', FtDataTable);

declare global {
  interface HTMLElementTagNameMap {
    'ft-data-table': FtDataTable;
  }
}
