import { LitElement, html, css, svg, nothing } from 'lit';

// Mirrors the React ArticleCard and Figma component "Article Card" (node 151:375). A media slot over a
// body with an accent `meta` line, `heading` (links to `href`), `excerpt` and a "Read more" link.
// `heading` avoids the native title attribute. Compiled shadow-DOM.

export class FtArticleCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .card {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    .media {
      display: block;
      height: 150px;
      background: var(--ft-accent-subtle);
    }
    .body {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-2);
      padding: var(--ft-space-4);
    }
    .meta {
      font-size: var(--ft-font-size-overline);
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ft-accent-default);
    }
    h3 {
      margin: 0;
      font-size: var(--ft-font-size-heading-h4);
      font-weight: var(--ft-font-weight-heading-h4);
    }
    h3 a {
      color: var(--ft-text-primary);
      text-decoration: none;
      border-radius: var(--ft-radius-sm);
      outline: 0;
    }
    h3 a:hover {
      color: var(--ft-accent-default);
    }
    h3 a:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
    .excerpt {
      margin: 0;
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-secondary);
    }
    .more {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: var(--ft-space-1);
      border-radius: var(--ft-radius-sm);
      color: var(--ft-accent-default);
      font-size: var(--ft-font-size-body-medium);
      text-decoration: none;
      outline: 0;
    }
    .more:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
  `;

  static override properties = {
    meta: { type: String },
    heading: { type: String },
    excerpt: { type: String },
    href: { type: String },
    linkLabel: { type: String, attribute: 'link-label' },
  };
  declare meta?: string;
  declare heading?: string;
  declare excerpt?: string;
  declare href: string;
  declare linkLabel: string;

  constructor() {
    super();
    this.href = '#';
    this.linkLabel = 'Read more';
  }

  override render() {
    return html`<article class="card">
      <div class="media"><slot name="media"></slot></div>
      <div class="body">
        ${this.meta ? html`<span class="meta">${this.meta}</span>` : nothing}
        <h3><a href=${this.href}>${this.heading}</a></h3>
        ${this.excerpt ? html`<p class="excerpt">${this.excerpt}</p>` : nothing}
        <a class="more" href=${this.href}>
          ${this.linkLabel}
          ${svg`<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`}
        </a>
      </div>
    </article>`;
  }
}

if (!customElements.get('ft-article-card')) customElements.define('ft-article-card', FtArticleCard);

declare global {
  interface HTMLElementTagNameMap {
    'ft-article-card': FtArticleCard;
  }
}
