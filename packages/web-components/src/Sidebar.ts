import { LitElement, html, css, nothing } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

// Mirrors the React Sidebar and Figma component "Sidebar" (node 140:253). A raised vertical nav with a
// brand slot and `items` (icon markup + label); the active item fills accent. Compiled shadow-DOM.

export interface FtSidebarItem {
  label: string;
  href?: string;
  active?: boolean;
  icon?: string;
}

export class FtSidebar extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    nav {
      display: flex;
      width: 248px;
      flex-direction: column;
      gap: var(--ft-space-2);
      padding: var(--ft-space-5) var(--ft-space-4);
      border-right: 1px solid var(--ft-border-default);
      background: var(--ft-bg-surface-raised);
      box-sizing: border-box;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: var(--ft-space-3);
      padding: 0 var(--ft-space-2) var(--ft-space-3);
    }
    a {
      display: flex;
      align-items: center;
      gap: var(--ft-space-3);
      padding: var(--ft-space-2) var(--ft-space-3);
      border-radius: var(--ft-radius-md);
      color: var(--ft-text-secondary);
      font-size: var(--ft-font-size-body-medium);
      text-decoration: none;
      outline: 0;
    }
    a .icon {
      display: flex;
      flex-shrink: 0;
    }
    a[aria-current='page'] {
      background: var(--ft-accent-default);
      color: var(--ft-text-on-accent);
    }
    a:not([aria-current='page']):hover {
      background: var(--ft-accent-subtle);
      color: var(--ft-text-primary);
    }
    a:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
  `;

  static override properties = { items: { attribute: false }, label: { type: String } };
  declare items: FtSidebarItem[];
  declare label?: string;

  constructor() {
    super();
    this.items = [];
  }

  override render() {
    return html`<nav aria-label=${this.label ?? 'Sidebar'}>
      <div class="brand"><slot name="brand"></slot></div>
      ${this.items.map(
        (item) =>
          html`<a href=${item.href ?? '#'} aria-current=${item.active ? 'page' : nothing}>
            ${
              item.icon
                ? html`<span class="icon" aria-hidden="true">${unsafeHTML(item.icon)}</span>`
                : nothing
            }
            ${item.label}
          </a>`,
      )}
    </nav>`;
  }
}

if (!customElements.get('ft-sidebar')) customElements.define('ft-sidebar', FtSidebar);

declare global {
  interface HTMLElementTagNameMap {
    'ft-sidebar': FtSidebar;
  }
}
