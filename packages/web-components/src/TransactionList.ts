import { LitElement, html, css, nothing } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import type { FtTransactionAmount } from './TransactionRow.js';

// Mirrors the React TransactionList and Figma component "Transaction List" (node 127:10). A surface
// card with a header (`heading` / `subtitle` + action slot) and a divided list of transactions supplied
// via the `items` property; each item's `icon` is an SVG markup string. Compiled shadow-DOM.

export interface FtTransactionItem {
  id: string;
  merchant: string;
  meta?: string;
  amount: string;
  amountType?: FtTransactionAmount;
  icon?: string;
}

export class FtTransactionList extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .card {
      display: flex;
      flex-direction: column;
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    .head {
      display: flex;
      align-items: center;
      gap: var(--ft-space-4);
      padding: var(--ft-space-4) var(--ft-space-4) 0;
    }
    .htext {
      display: flex;
      min-width: 0;
      flex: 1;
      flex-direction: column;
      gap: 2px;
    }
    h2 {
      margin: 0;
      font-size: var(--ft-font-size-heading-h4);
      font-weight: var(--ft-font-weight-heading-h4);
      color: var(--ft-text-primary);
    }
    .subtitle {
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-secondary);
    }
    ul {
      display: flex;
      flex-direction: column;
      margin: var(--ft-space-2) 0 0;
      padding: 0;
      list-style: none;
    }
    li + li {
      border-top: 1px solid var(--ft-border-subtle);
    }
    .row {
      display: flex;
      align-items: center;
      gap: var(--ft-space-3);
      padding: var(--ft-space-3) var(--ft-space-4);
    }
    .icon {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: var(--ft-radius-full);
      background: var(--ft-accent-subtle);
      color: var(--ft-accent-default);
    }
    .text {
      display: flex;
      min-width: 0;
      flex: 1;
      flex-direction: column;
      gap: 2px;
    }
    .merchant {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-primary);
    }
    .meta {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-secondary);
    }
    .amount {
      flex-shrink: 0;
      font-size: var(--ft-font-size-body-medium);
      font-variant-numeric: tabular-nums;
      color: var(--ft-text-primary);
    }
    .amount.positive {
      color: var(--ft-status-success);
      font-weight: 500;
    }
  `;

  static override properties = {
    heading: { type: String },
    subtitle: { type: String },
    items: { attribute: false },
  };
  declare heading?: string;
  declare subtitle?: string;
  declare items: FtTransactionItem[];

  constructor() {
    super();
    this.items = [];
  }

  override render() {
    return html`<div class="card">
      <div class="head">
        <div class="htext">
          <h2>${this.heading}</h2>
          ${this.subtitle ? html`<span class="subtitle">${this.subtitle}</span>` : nothing}
        </div>
        <span class="action"><slot name="action"></slot></span>
      </div>
      <ul>
        ${this.items.map(
          (item) =>
            html`<li>
              <div class="row">
                <span class="icon" aria-hidden="true"
                  >${item.icon ? unsafeHTML(item.icon) : ''}</span
                >
                <div class="text">
                  <span class="merchant">${item.merchant}</span>
                  ${item.meta ? html`<span class="meta">${item.meta}</span>` : nothing}
                </div>
                <span class="amount ${item.amountType ?? 'default'}">${item.amount}</span>
              </div>
            </li>`,
        )}
      </ul>
    </div>`;
  }
}

if (!customElements.get('ft-transaction-list'))
  customElements.define('ft-transaction-list', FtTransactionList);

declare global {
  interface HTMLElementTagNameMap {
    'ft-transaction-list': FtTransactionList;
  }
}
