import { LitElement, html, css, svg, nothing } from 'lit';

// Mirrors the React BottomSheet and Figma component "Bottom Sheet" (node 80:122). A dialog anchored to
// the bottom edge over a scrim, with a grabber, title + close, body slot and an actions footer slot.
// `heading` property (avoids native title). Closes on Escape / scrim / close. Compiled shadow-DOM.

export class FtBottomSheet extends LitElement {
  static override styles = css`
    :host {
      display: contents;
    }
    .overlay {
      position: fixed;
      inset: 0;
      z-index: 50;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }
    .scrim {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
    }
    .sheet {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-4);
      width: 100%;
      max-width: 440px;
      padding: var(--ft-space-3) var(--ft-space-5) var(--ft-space-5);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg) var(--ft-radius-lg) 0 0;
      background: var(--ft-bg-surface-raised);
      box-shadow: var(--ft-elevation-3);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .grabber {
      width: 36px;
      height: 4px;
      margin: 0 auto;
      border-radius: var(--ft-radius-full);
      background: var(--ft-border-strong);
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--ft-space-2);
    }
    h2 {
      margin: 0;
      font-size: var(--ft-font-size-heading-h4);
      font-weight: var(--ft-font-weight-heading-h4);
      color: var(--ft-text-primary);
    }
    .close {
      border: 0;
      padding: var(--ft-space-1);
      margin: calc(var(--ft-space-1) * -1);
      background: transparent;
      color: var(--ft-text-secondary);
      cursor: pointer;
      outline: 0;
      border-radius: var(--ft-radius-sm);
    }
    .close:hover {
      color: var(--ft-text-primary);
    }
    .close:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
    .body {
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-secondary);
    }
    .actions {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-2);
    }
  `;

  static override properties = {
    open: { type: Boolean, reflect: true },
    heading: { type: String },
  };
  declare open: boolean;
  declare heading?: string;

  constructor() {
    super();
    this.open = false;
    this._onKey = this._onKey.bind(this);
  }

  private _onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') this._close();
  }

  override connectedCallback() {
    super.connectedCallback();
    document.addEventListener('keydown', this._onKey);
  }
  override disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this._onKey);
  }

  private _close() {
    this.open = false;
    this.dispatchEvent(new Event('close', { bubbles: true, composed: true }));
  }

  override render() {
    if (!this.open) return nothing;
    return html`<div class="overlay">
      <div class="scrim" @click=${this._close}></div>
      <div class="sheet" role="dialog" aria-modal="true" aria-label=${this.heading ?? nothing}>
        <div class="grabber" aria-hidden="true"></div>
        <div class="head">
          ${this.heading ? html`<h2>${this.heading}</h2>` : html`<span></span>`}
          <button class="close" type="button" aria-label="Close" @click=${this._close}>
            ${svg`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>`}
          </button>
        </div>
        <div class="body"><slot></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
      </div>
    </div>`;
  }
}

if (!customElements.get('ft-bottom-sheet')) customElements.define('ft-bottom-sheet', FtBottomSheet);

declare global {
  interface HTMLElementTagNameMap {
    'ft-bottom-sheet': FtBottomSheet;
  }
}
