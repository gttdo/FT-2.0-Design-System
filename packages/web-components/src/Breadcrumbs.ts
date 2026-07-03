import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Breadcrumbs and Figma component "Breadcrumbs" (node 66:42). Items via the `items`
// property. Compiled shadow-DOM CSS against --ft-*.

export interface FtBreadcrumbItem {
  label: string;
  href?: string;
}

export class FtBreadcrumbs extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    ol {
      display: flex;
      align-items: center;
      gap: var(--ft-space-2);
      margin: 0;
      padding: 0;
      list-style: none;
      font-size: var(--ft-font-size-body-small);
    }
    a {
      color: var(--ft-text-secondary);
      text-decoration: none;
      transition: color 120ms ease;
    }
    a:hover {
      color: var(--ft-text-primary);
    }
    .current {
      color: var(--ft-text-primary);
    }
    .link {
      color: var(--ft-text-secondary);
    }
    .sep {
      color: var(--ft-text-tertiary);
    }
  `;

  static override properties = { items: { attribute: false } };
  declare items: FtBreadcrumbItem[];

  constructor() {
    super();
    this.items = [];
  }

  override render() {
    return html`<nav aria-label="Breadcrumb">
      <ol>
        ${this.items.map((item, i) => {
          const isLast = i === this.items.length - 1;
          return html`<li>
              ${
                isLast || !item.href
                  ? html`<span
                      class=${isLast ? 'current' : 'link'}
                      aria-current=${isLast ? 'page' : nothing}
                      >${item.label}</span
                    >`
                  : html`<a href=${item.href}>${item.label}</a>`
              }
            </li>
            ${isLast ? nothing : html`<li class="sep" aria-hidden="true">/</li>`}`;
        })}
      </ol>
    </nav>`;
  }
}

if (!customElements.get('ft-breadcrumbs')) customElements.define('ft-breadcrumbs', FtBreadcrumbs);

declare global {
  interface HTMLElementTagNameMap {
    'ft-breadcrumbs': FtBreadcrumbs;
  }
}
