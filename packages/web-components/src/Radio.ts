import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Radio and Figma component "Radio" (node 33:30) with an identical prop set.
// Note: native radio grouping works within one DOM tree; because each <ft-radio> has its own shadow
// input, cross-element grouping needs a Radio Group container (a molecule) — a follow-up.

export type FtRadioState = 'default' | 'disabled' | 'focus';

export class FtRadio extends LitElement {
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
    .ring {
      box-sizing: border-box;
      width: 18px;
      height: 18px;
      display: grid;
      place-items: center;
      border-radius: 9999px;
      border: 1.5px solid var(--ft-border-strong);
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease;
    }
    :host([state='disabled']) .ring,
    :host([disabled]) .ring {
      border-color: var(--ft-border-subtle);
    }
    :host([selected]) .ring {
      border-color: var(--ft-accent-default);
    }
    :host([selected][state='disabled']) .ring,
    :host([selected][disabled]) .ring {
      border-color: var(--ft-border-strong);
    }
    input:focus-visible ~ .ring,
    :host([state='focus']) .ring {
      box-shadow:
        0 0 0 2px var(--ft-bg-canvas),
        0 0 0 4px var(--ft-focus-ring);
    }
    .dot {
      width: var(--ft-space-2);
      height: var(--ft-space-2);
      border-radius: 9999px;
      background: var(--ft-accent-default);
      display: none;
    }
    :host([selected]) .dot {
      display: block;
    }
    :host([selected][state='disabled']) .dot,
    :host([selected][disabled]) .dot {
      background: var(--ft-text-tertiary);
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
    selected: { type: Boolean, reflect: true },
    state: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { type: String },
    value: { type: String },
  };

  declare label?: string;
  declare selected: boolean;
  declare state: FtRadioState;
  declare disabled: boolean;
  declare name?: string;
  declare value?: string;

  constructor() {
    super();
    this.selected = false;
    this.state = 'default';
    this.disabled = false;
  }

  private _onChange() {
    this.selected = true;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  override render() {
    const isDisabled = this.disabled || this.state === 'disabled';
    return html`
      <label>
        <input
          type="radio"
          name=${this.name ?? nothing}
          .checked=${this.selected}
          ?disabled=${isDisabled}
          @change=${this._onChange}
        />
        <span class="ring" aria-hidden="true"><span class="dot"></span></span>
        ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      </label>
    `;
  }
}

if (!customElements.get('ft-radio')) {
  customElements.define('ft-radio', FtRadio);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-radio': FtRadio;
  }
}
