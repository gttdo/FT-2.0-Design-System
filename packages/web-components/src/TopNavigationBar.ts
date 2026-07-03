import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React TopNavigationBar and Figma component "Top Navigation Bar" (node 129:56). A brand
// slot, `links` property and a trailing `actions` slot. Compiled shadow-DOM.

export interface FtNavLink {
  label: string;
  href?: string;
  active?: boolean;
}

export class FtTopNavigationBar extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    header {
      display: flex;
      align-items: center;
      gap: var(--ft-space-6);
      padding: var(--ft-space-3) var(--ft-space-6);
      border-bottom: 1px solid var(--ft-border-default);
      background: var(--ft-bg-surface-raised);
    }
    .brand {
      display: flex;
      flex-shrink: 0;
      align-items: center;
    }
    nav {
      display: flex;
      align-items: center;
      gap: var(--ft-space-6);
    }
    a {
      border-radius: var(--ft-radius-sm);
      color: var(--ft-text-secondary);
      font-size: var(--ft-font-size-body-medium);
      text-decoration: none;
      outline: 0;
    }
    a[aria-current='page'] {
      color: var(--ft-text-primary);
    }
    a:hover {
      color: var(--ft-text-primary);
    }
    a:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
    .actions {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      gap: var(--ft-space-3);
      margin-left: auto;
    }
  `;

  static override properties = { links: { attribute: false }, label: { type: String } };
  declare links: FtNavLink[];
  declare label?: string;

  constructor() {
    super();
    this.links = [];
  }

  override render() {
    return html`<header>
      <span class="brand"><slot name="brand"></slot></span>
      ${
        this.links.length
          ? html`<nav aria-label=${this.label ?? 'Primary'}>
              ${this.links.map(
                (link) =>
                  html`<a href=${link.href ?? '#'} aria-current=${link.active ? 'page' : nothing}
                    >${link.label}</a
                  >`,
              )}
            </nav>`
          : nothing
      }
      <span class="actions"><slot name="actions"></slot></span>
    </header>`;
  }
}

if (!customElements.get('ft-top-navigation-bar'))
  customElements.define('ft-top-navigation-bar', FtTopNavigationBar);

declare global {
  interface HTMLElementTagNameMap {
    'ft-top-navigation-bar': FtTopNavigationBar;
  }
}
