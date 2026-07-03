import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Avatar and Figma component "Avatar" (node 39:37) with an identical prop set.
// Compiled shadow-DOM CSS against --ft-* custom properties.

export type FtAvatarType = 'initials' | 'icon';
export type FtAvatarSize = 'small' | 'medium' | 'large';

export class FtAvatar extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
    }
    .avatar {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: var(--ft-radius-full);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
      user-select: none;
      background: var(--ft-bg-surface-raised);
      color: var(--ft-text-secondary);
    }
    :host([type='initials']) .avatar {
      background: var(--ft-accent-default);
      color: var(--ft-text-on-accent);
    }
    :host(:not([size='medium']):not([size='large'])) .avatar {
      width: 32px;
      height: 32px;
      font-size: var(--ft-font-size-label-small);
      font-weight: var(--ft-font-weight-label-small);
    }
    :host([size='medium']) .avatar {
      width: 40px;
      height: 40px;
      font-size: var(--ft-font-size-label-large);
      font-weight: var(--ft-font-weight-label-large);
    }
    :host([size='large']) .avatar {
      width: 48px;
      height: 48px;
      font-size: var(--ft-font-size-body-medium);
    }
    svg {
      width: 60%;
      height: 60%;
    }
    ::slotted(*) {
      display: inline-flex;
    }
  `;

  static override properties = {
    type: { type: String, reflect: true },
    size: { type: String, reflect: true },
    initials: { type: String },
    label: { type: String },
  };

  declare type: FtAvatarType;
  declare size: FtAvatarSize;
  declare initials?: string;
  declare label?: string;

  constructor() {
    super();
    this.type = 'initials';
    this.size = 'medium';
  }

  override render() {
    const name = this.label ?? (this.type === 'initials' ? this.initials : undefined) ?? 'Avatar';
    const glyph = html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 1.75c-3.9 0-7.25 1.95-7.25 4.6V20h14.5v-1.65c0-2.65-3.35-4.6-7.25-4.6Z"
      />
    </svg>`;
    return html`
      <span class="avatar" role="img" aria-label=${name}>
        ${
          this.type === 'initials'
            ? html`<span aria-hidden="true">${this.initials ?? nothing}</span>`
            : html`<slot>${glyph}</slot>`
        }
      </span>
    `;
  }
}

if (!customElements.get('ft-avatar')) {
  customElements.define('ft-avatar', FtAvatar);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-avatar': FtAvatar;
  }
}
