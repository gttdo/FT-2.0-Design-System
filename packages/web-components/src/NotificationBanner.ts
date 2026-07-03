import { LitElement, html, css, svg } from 'lit';

// Mirrors the React NotificationBanner and Figma component "Notification Banner" (node 62:59). A
// status/*-subtle box with a colored status icon + message. Compiled shadow-DOM CSS against --ft-*.

export type FtNotificationBannerType = 'info' | 'success' | 'warning' | 'error';

const PATHS: Record<FtNotificationBannerType, ReturnType<typeof svg>> = {
  info: svg`<path d="M12 8h.01M11 12h1v4h1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>`,
  success: svg`<path d="m8 12 3 3 5-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>`,
  warning: svg`<path d="M12 9v4m0 3h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>`,
  error: svg`<path d="m9 9 6 6m0-6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>`,
};

export class FtNotificationBanner extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    .banner {
      display: flex;
      align-items: flex-start;
      gap: var(--ft-space-2);
      padding: var(--ft-space-3);
      border-radius: var(--ft-radius-md);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
      font-size: var(--ft-font-size-body-small);
      line-height: var(--ft-font-line-height-body-small);
      color: var(--ft-text-primary);
      background: var(--ft-status-info-subtle);
    }
    :host([type='success']) .banner {
      background: var(--ft-status-success-subtle);
    }
    :host([type='warning']) .banner {
      background: var(--ft-status-warning-subtle);
    }
    :host([type='error']) .banner {
      background: var(--ft-status-error-subtle);
    }
    .icon {
      flex-shrink: 0;
      margin-top: 1px;
      color: var(--ft-status-info);
    }
    :host([type='success']) .icon {
      color: var(--ft-status-success);
    }
    :host([type='warning']) .icon {
      color: var(--ft-status-warning);
    }
    :host([type='error']) .icon {
      color: var(--ft-status-error);
    }
  `;

  static override properties = {
    type: { type: String, reflect: true },
    message: { type: String },
  };

  declare type: FtNotificationBannerType;
  declare message?: string;

  constructor() {
    super();
    this.type = 'info';
  }

  override updated() {
    this.setAttribute(
      'role',
      this.type === 'error' || this.type === 'warning' ? 'alert' : 'status',
    );
  }

  override render() {
    return html`
      <div class="banner">
        <span class="icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            ${svg`<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"></circle>`}
            ${PATHS[this.type]}
          </svg>
        </span>
        <span>${this.message ?? html`<slot></slot>`}</span>
      </div>
    `;
  }
}

if (!customElements.get('ft-notification-banner')) {
  customElements.define('ft-notification-banner', FtNotificationBanner);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-notification-banner': FtNotificationBanner;
  }
}
