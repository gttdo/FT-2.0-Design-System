import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Switch and Figma component "Switch" (node 35:36) with an identical prop set.
// Compiled shadow-DOM CSS against --ft-* custom properties.

export type FtSwitchState = 'default' | 'disabled' | 'focus';

export class FtSwitch extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    label {
      display: inline-flex;
      align-items: center;
      gap: var(--ft-space-2);
      cursor: pointer;
    }
    :host([state='disabled']) label,
    :host([disabled]) label {
      cursor: not-allowed;
    }
    input {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
      border: 0;
    }
    .track {
      box-sizing: border-box;
      position: relative;
      display: inline-flex;
      align-items: center;
      width: 44px;
      height: 24px;
      padding: 3px;
      border-radius: 9999px;
      background: var(--ft-border-strong);
      transition:
        background-color 120ms ease,
        box-shadow 120ms ease;
    }
    :host([state='disabled']) .track,
    :host([disabled]) .track {
      background: var(--ft-border-subtle);
    }
    :host([value]) .track {
      background: var(--ft-accent-default);
    }
    :host([value][state='disabled']) .track,
    :host([value][disabled]) .track {
      background: var(--ft-border-strong);
    }
    input:focus-visible ~ .track,
    :host([state='focus']) .track {
      box-shadow:
        0 0 0 2px var(--ft-bg-canvas),
        0 0 0 4px var(--ft-focus-ring);
    }
    .thumb {
      width: 18px;
      height: 18px;
      border-radius: 9999px;
      background: var(--ft-neutral-0);
      transition: transform 120ms ease;
    }
    :host([value]) .thumb {
      transform: translateX(20px);
    }
    .label {
      font-size: var(--ft-font-size-body-small);
      line-height: var(--ft-font-line-height-body-small);
      color: var(--ft-text-primary);
    }
    :host([state='disabled']) .label,
    :host([disabled]) .label {
      color: var(--ft-text-tertiary);
    }
  `;

  static override properties = {
    label: { type: String },
    value: { type: Boolean, reflect: true },
    state: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare label?: string;
  declare value: boolean;
  declare state: FtSwitchState;
  declare disabled: boolean;

  constructor() {
    super();
    this.value = false;
    this.state = 'default';
    this.disabled = false;
  }

  private _onChange(e: Event) {
    this.value = (e.target as HTMLInputElement).checked;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  override render() {
    const isDisabled = this.disabled || this.state === 'disabled';
    return html`
      <label>
        <input
          type="checkbox"
          role="switch"
          .checked=${this.value}
          ?disabled=${isDisabled}
          @change=${this._onChange}
        />
        <span class="track" aria-hidden="true"><span class="thumb"></span></span>
        ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      </label>
    `;
  }
}

if (!customElements.get('ft-switch')) {
  customElements.define('ft-switch', FtSwitch);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-switch': FtSwitch;
  }
}
