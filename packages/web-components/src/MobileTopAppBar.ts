import { LitElement, html, css, svg, nothing } from 'lit';

// Mirrors the React MobileTopAppBar and Figma component "Mobile Top App Bar" (node 89:151). `heading`
// property (avoids native title); trailing action slotted. Shadow-DOM CSS.

export class FtMobileTopAppBar extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    header {
      display: flex;
      align-items: center;
      gap: var(--ft-space-3);
      padding: var(--ft-space-3) var(--ft-space-4);
      border-bottom: 1px solid var(--ft-border-default);
      background: var(--ft-bg-surface-raised);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .back {
      flex-shrink: 0;
      border: 0;
      padding: var(--ft-space-1);
      margin: calc(var(--ft-space-1) * -1);
      background: transparent;
      color: var(--ft-text-secondary);
      cursor: pointer;
      outline: 0;
      border-radius: var(--ft-radius-sm);
    }
    .back:hover {
      color: var(--ft-text-primary);
    }
    .back:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
    h1 {
      flex: 1;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: var(--ft-font-size-body-large);
      font-weight: 500;
      color: var(--ft-text-primary);
    }
    .action {
      flex-shrink: 0;
    }
  `;

  static override properties = { heading: { type: String }, back: { type: Boolean } };
  declare heading?: string;
  declare back: boolean;

  constructor() {
    super();
    this.back = false;
  }

  private _back() {
    this.dispatchEvent(new Event('back', { bubbles: true, composed: true }));
  }

  override render() {
    return html`<header>
      ${
        this.back
          ? html`<button class="back" type="button" aria-label="Back" @click=${this._back}>
              ${svg`<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="m15 18-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`}
            </button>`
          : nothing
      }
      <h1>${this.heading}</h1>
      <span class="action"><slot name="action"></slot></span>
    </header>`;
  }
}

if (!customElements.get('ft-mobile-top-app-bar'))
  customElements.define('ft-mobile-top-app-bar', FtMobileTopAppBar);

declare global {
  interface HTMLElementTagNameMap {
    'ft-mobile-top-app-bar': FtMobileTopAppBar;
  }
}
