import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Toast and Figma component "Toast" (node 86:198). Icon is slotted. Shadow-DOM CSS.

export class FtToast extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
    }
    .toast {
      display: inline-flex;
      align-items: center;
      gap: var(--ft-space-3);
      padding: var(--ft-space-3) var(--ft-space-4);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface-raised);
      color: var(--ft-text-primary);
      box-shadow: var(--ft-elevation-2);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
      font-size: var(--ft-font-size-body-small);
    }
    .icon {
      display: inline-flex;
      flex-shrink: 0;
      color: var(--ft-text-secondary);
    }
    button {
      flex-shrink: 0;
      border: 0;
      background: transparent;
      color: var(--ft-accent-default);
      font: inherit;
      font-weight: 500;
      cursor: pointer;
      outline: 0;
    }
    button:hover {
      color: var(--ft-accent-hover);
    }
    button:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
      border-radius: var(--ft-radius-sm);
    }
  `;

  static override properties = { message: { type: String }, action: { type: String } };
  declare message?: string;
  declare action?: string;

  private _onAction() {
    this.dispatchEvent(new Event('action', { bubbles: true, composed: true }));
  }

  override render() {
    return html`<div class="toast" role="status">
      <span class="icon" aria-hidden="true"><slot name="icon"></slot></span>
      <span>${this.message}</span>
      ${
        this.action
          ? html`<button type="button" @click=${this._onAction}>${this.action}</button>`
          : nothing
      }
    </div>`;
  }
}

if (!customElements.get('ft-toast')) customElements.define('ft-toast', FtToast);

declare global {
  interface HTMLElementTagNameMap {
    'ft-toast': FtToast;
  }
}
