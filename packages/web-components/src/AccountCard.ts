import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React AccountCard and Figma component "Account Card" (node 125:22). Eyebrow `meta`,
// account `name`, `balanceLabel` + `balance`, a `brand` slot (top-right) and an `actions` slot.
// Compiled shadow-DOM.

export class FtAccountCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-4);
      padding: var(--ft-space-5);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    .top {
      display: flex;
      align-items: flex-start;
      gap: var(--ft-space-3);
    }
    .id {
      display: flex;
      min-width: 0;
      flex: 1;
      flex-direction: column;
      gap: 2px;
    }
    .meta {
      font-size: var(--ft-font-size-overline);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ft-text-secondary);
    }
    .name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: var(--ft-font-size-body-large);
      font-weight: 500;
      color: var(--ft-text-primary);
    }
    .brand {
      flex-shrink: 0;
    }
    .bal {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .bal-label {
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-secondary);
    }
    .bal-value {
      font-size: var(--ft-font-size-heading-h2);
      font-weight: var(--ft-font-weight-heading-h2);
      color: var(--ft-text-primary);
    }
    .actions {
      display: flex;
      gap: var(--ft-space-2);
    }
  `;

  static override properties = {
    meta: { type: String },
    name: { type: String },
    balanceLabel: { type: String },
    balance: { type: String },
  };
  declare meta?: string;
  declare name?: string;
  declare balanceLabel: string;
  declare balance?: string;

  constructor() {
    super();
    this.balanceLabel = 'Available balance';
  }

  override render() {
    return html`<div class="card">
      <div class="top">
        <div class="id">
          ${this.meta ? html`<span class="meta">${this.meta}</span>` : nothing}
          <span class="name">${this.name}</span>
        </div>
        <span class="brand"><slot name="brand"></slot></span>
      </div>
      <div class="bal">
        ${this.balanceLabel ? html`<span class="bal-label">${this.balanceLabel}</span>` : nothing}
        <span class="bal-value">${this.balance}</span>
      </div>
      <div class="actions"><slot name="actions"></slot></div>
    </div>`;
  }
}

if (!customElements.get('ft-account-card')) customElements.define('ft-account-card', FtAccountCard);

declare global {
  interface HTMLElementTagNameMap {
    'ft-account-card': FtAccountCard;
  }
}
