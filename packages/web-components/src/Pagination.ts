import { LitElement, html, css, svg, nothing } from 'lit';

// Mirrors the React Pagination and Figma component "Pagination" (node 66:89). Compiled shadow-DOM CSS.

function pageList(page: number, count: number): (number | 'ellipsis')[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const out: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(count - 1, page + 1);
  if (start > 2) out.push('ellipsis');
  for (let i = start; i <= end; i++) out.push(i);
  if (end < count - 1) out.push('ellipsis');
  out.push(count);
  return out;
}

export class FtPagination extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    ul {
      display: flex;
      align-items: center;
      gap: var(--ft-space-1);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 32px;
      min-width: 32px;
      padding: 0 var(--ft-space-1);
      border: 0;
      border-radius: var(--ft-radius-md);
      background: transparent;
      color: var(--ft-text-secondary);
      font: inherit;
      font-size: var(--ft-font-size-body-small);
      cursor: pointer;
      outline: 0;
      transition: background-color 120ms ease;
    }
    button:hover:not(:disabled):not([aria-current='page']) {
      background: var(--ft-bg-surface);
    }
    button[aria-current='page'] {
      background: var(--ft-accent-default);
      color: var(--ft-text-on-accent);
    }
    button:disabled {
      cursor: not-allowed;
      color: var(--ft-text-tertiary);
    }
    button:focus-visible {
      box-shadow:
        0 0 0 2px var(--ft-bg-canvas),
        0 0 0 4px var(--ft-focus-ring);
    }
    .ellipsis {
      padding: 0 var(--ft-space-1);
      color: var(--ft-text-tertiary);
    }
  `;

  static override properties = {
    page: { type: Number },
    count: { type: Number },
  };
  declare page: number;
  declare count: number;

  constructor() {
    super();
    this.page = 1;
    this.count = 1;
  }

  private _go(p: number) {
    this.dispatchEvent(
      new CustomEvent('change', { detail: { page: p }, bubbles: true, composed: true }),
    );
  }

  private _chevron(dir: 'left' | 'right') {
    return svg`<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d=${dir === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
  }

  override render() {
    return html`<nav aria-label="Pagination">
      <ul>
        <li>
          <button
            aria-label="Previous page"
            ?disabled=${this.page <= 1}
            @click=${() => this._go(this.page - 1)}
          >
            ${this._chevron('left')}
          </button>
        </li>
        ${pageList(this.page, this.count).map((p) =>
          p === 'ellipsis'
            ? html`<li class="ellipsis" aria-hidden="true">…</li>`
            : html`<li>
                <button
                  aria-label=${`Page ${p}`}
                  aria-current=${p === this.page ? 'page' : nothing}
                  @click=${() => this._go(p)}
                >
                  ${p}
                </button>
              </li>`,
        )}
        <li>
          <button
            aria-label="Next page"
            ?disabled=${this.page >= this.count}
            @click=${() => this._go(this.page + 1)}
          >
            ${this._chevron('right')}
          </button>
        </li>
      </ul>
    </nav>`;
  }
}

if (!customElements.get('ft-pagination')) customElements.define('ft-pagination', FtPagination);

declare global {
  interface HTMLElementTagNameMap {
    'ft-pagination': FtPagination;
  }
}
