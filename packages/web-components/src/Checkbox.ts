import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Checkbox and Figma component "Checkbox" (node 28:32). Same prop set; the WC encodes
// "Selected" as the string attribute values from Figma (unchecked/checked/indeterminate).

export type FtCheckboxSelected = 'unchecked' | 'checked' | 'indeterminate';
export type FtCheckboxState = 'default' | 'disabled' | 'focus';

export class FtCheckbox extends LitElement {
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
    .box {
      box-sizing: border-box;
      width: 18px;
      height: 18px;
      display: grid;
      place-items: center;
      border-radius: var(--ft-radius-sm);
      border: 1.5px solid var(--ft-border-strong);
      color: var(--ft-text-on-accent);
      transition:
        background-color 120ms ease,
        border-color 120ms ease,
        box-shadow 120ms ease;
    }
    :host([state='disabled']) .box,
    :host([disabled]) .box {
      border-color: var(--ft-border-subtle);
    }
    :host([selected='checked']) .box,
    :host([selected='indeterminate']) .box {
      border-color: transparent;
      background: var(--ft-accent-default);
    }
    :host([selected='checked'][state='disabled']) .box,
    :host([selected='indeterminate'][state='disabled']) .box,
    :host([selected='checked'][disabled]) .box,
    :host([selected='indeterminate'][disabled]) .box {
      background: var(--ft-border-strong);
    }
    input:focus-visible ~ .box,
    :host([state='focus']) .box {
      box-shadow:
        0 0 0 2px var(--ft-bg-canvas),
        0 0 0 4px var(--ft-focus-ring);
    }
    .glyph {
      display: none;
    }
    :host([selected='checked']) .check,
    :host([selected='indeterminate']) .dash {
      display: block;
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
    selected: { type: String, reflect: true },
    state: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare label?: string;
  declare selected: FtCheckboxSelected;
  declare state: FtCheckboxState;
  declare disabled: boolean;

  constructor() {
    super();
    this.selected = 'unchecked';
    this.state = 'default';
    this.disabled = false;
  }

  private _onChange(e: Event) {
    const checked = (e.target as HTMLInputElement).checked;
    this.selected = checked ? 'checked' : 'unchecked';
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  override render() {
    const isDisabled = this.disabled || this.state === 'disabled';
    return html`
      <label>
        <input
          type="checkbox"
          .checked=${this.selected === 'checked'}
          .indeterminate=${this.selected === 'indeterminate'}
          ?disabled=${isDisabled}
          aria-checked=${
            this.selected === 'indeterminate'
              ? 'mixed'
              : this.selected === 'checked'
                ? 'true'
                : 'false'
          }
          @change=${this._onChange}
        />
        <span class="box" aria-hidden="true">
          <svg class="glyph check" width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 6 9 17l-5-5"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg class="glyph dash" width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M6 12h12" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
          </svg>
        </span>
        ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      </label>
    `;
  }
}

if (!customElements.get('ft-checkbox')) {
  customElements.define('ft-checkbox', FtCheckbox);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-checkbox': FtCheckbox;
  }
}
