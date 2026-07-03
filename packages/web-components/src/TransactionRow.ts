import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React TransactionRow and Figma component "Transaction Row" (node 126:9). A leading icon
// slot, `merchant` + `meta` line and a trailing `amount`. Positive amounts use the success color.
// Compiled shadow-DOM.

export type FtTransactionAmount = 'default' | 'positive';

export class FtTransactionRow extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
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
    merchant: { type: String },
    meta: { type: String },
    amount: { type: String },
    amountType: { type: String, attribute: 'amount-type' },
  };
  declare merchant?: string;
  declare meta?: string;
  declare amount?: string;
  declare amountType: FtTransactionAmount;

  constructor() {
    super();
    this.amountType = 'default';
  }

  override render() {
    return html`<div class="row">
      <span class="icon" aria-hidden="true"><slot name="icon"></slot></span>
      <div class="text">
        <span class="merchant">${this.merchant}</span>
        ${this.meta ? html`<span class="meta">${this.meta}</span>` : nothing}
      </div>
      <span class="amount ${this.amountType}">${this.amount}</span>
    </div>`;
  }
}

if (!customElements.get('ft-transaction-row'))
  customElements.define('ft-transaction-row', FtTransactionRow);

declare global {
  interface HTMLElementTagNameMap {
    'ft-transaction-row': FtTransactionRow;
  }
}
