import { LitElement, html, css, svg, nothing } from 'lit';

// Mirrors the React Accordion and Figma component "Accordion" (node 86:156). Body is slotted or set
// via the `body` property. Compiled shadow-DOM CSS.

export class FtAccordion extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .root {
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface);
    }
    h3 {
      margin: 0;
    }
    button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--ft-space-2);
      width: 100%;
      padding: var(--ft-space-4);
      border: 0;
      background: transparent;
      color: var(--ft-text-primary);
      font: inherit;
      font-size: var(--ft-font-size-body-medium);
      text-align: left;
      cursor: pointer;
      outline: 0;
    }
    button:focus-visible {
      box-shadow: inset 0 0 0 2px var(--ft-focus-ring);
    }
    .chevron {
      flex-shrink: 0;
      color: var(--ft-text-secondary);
      transition: transform 120ms ease;
    }
    :host([expanded]) .chevron {
      transform: rotate(180deg);
    }
    .panel {
      padding: 0 var(--ft-space-4) var(--ft-space-4);
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-secondary);
    }
  `;

  // `heading` (not `title`) avoids the native HTMLElement.title attribute.
  static override properties = {
    heading: { type: String },
    body: { type: String },
    expanded: { type: Boolean, reflect: true },
  };
  declare heading?: string;
  declare body?: string;
  declare expanded: boolean;

  constructor() {
    super();
    this.expanded = false;
  }

  private _toggle() {
    this.expanded = !this.expanded;
    this.dispatchEvent(
      new CustomEvent('toggle', {
        detail: { expanded: this.expanded },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`<div class="root">
      <h3>
        <button
          id="header"
          aria-expanded=${this.expanded ? 'true' : 'false'}
          aria-controls="panel"
          @click=${this._toggle}
        >
          ${this.heading}
          <span class="chevron" aria-hidden="true">
            ${svg`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`}
          </span>
        </button>
      </h3>
      ${
        this.expanded
          ? html`<div class="panel" id="panel" role="region" aria-labelledby="header">
              ${this.body ?? html`<slot></slot>`}
            </div>`
          : nothing
      }
    </div>`;
  }
}

if (!customElements.get('ft-accordion')) customElements.define('ft-accordion', FtAccordion);

declare global {
  interface HTMLElementTagNameMap {
    'ft-accordion': FtAccordion;
  }
}
