import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Text Field and Figma component "Text Field" (node 30:39) with an identical public
// API. Compiled shadow-DOM CSS against --ft-* custom properties (which pierce the shadow DOM).
// Note: the internal <input> is not yet form-associated (ElementInternals) — read the value via the
// element's `value` property or the composed `input` event. Full form participation is a follow-up.

export type FtTextFieldState = 'default' | 'focus' | 'filled' | 'error' | 'success' | 'disabled';

export class FtTextField extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .root {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-2);
    }
    .label-row {
      display: flex;
      align-items: center;
      gap: var(--ft-space-1);
    }
    label {
      font-size: var(--ft-font-size-label-small);
      line-height: var(--ft-font-line-height-label-small);
      font-weight: var(--ft-font-weight-label-small);
      letter-spacing: var(--ft-font-letter-spacing-label-small);
      color: var(--ft-text-secondary);
    }
    .req {
      color: var(--ft-status-error);
      font-size: var(--ft-font-size-label-small);
    }
    .field {
      display: flex;
      align-items: center;
      gap: var(--ft-space-2);
      background: var(--ft-bg-surface);
      border-radius: var(--ft-radius-md);
      padding: var(--ft-space-3);
      box-shadow: inset 0 0 0 1px var(--ft-border-default);
      transition: box-shadow 120ms ease;
    }
    .field:focus-within,
    :host([state='focus']) .field {
      box-shadow: inset 0 0 0 2px var(--ft-accent-default);
    }
    :host([state='error']) .field {
      box-shadow: inset 0 0 0 1.5px var(--ft-status-error);
    }
    :host([state='success']) .field {
      box-shadow: inset 0 0 0 1.5px var(--ft-status-success);
    }
    :host([state='disabled']) .field,
    :host([disabled]) .field {
      box-shadow: inset 0 0 0 1px var(--ft-border-subtle);
    }
    input {
      min-width: 0;
      flex: 1;
      border: 0;
      outline: 0;
      background: transparent;
      font-family: inherit;
      font-size: var(--ft-font-size-body-medium);
      line-height: var(--ft-font-line-height-body-medium);
      color: var(--ft-text-primary);
    }
    input::placeholder {
      color: var(--ft-text-tertiary);
    }
    input:disabled {
      color: var(--ft-text-tertiary);
      cursor: not-allowed;
    }
    .icon {
      display: inline-flex;
      flex-shrink: 0;
      color: var(--ft-text-secondary);
    }
    .helper {
      font-size: var(--ft-font-size-label-small);
      line-height: var(--ft-font-line-height-label-small);
      color: var(--ft-text-tertiary);
    }
    .field:focus-within ~ .helper,
    :host([state='focus']) .helper {
      color: var(--ft-text-secondary);
    }
    :host([state='error']) .helper {
      color: var(--ft-status-error);
    }
    :host([state='success']) .helper {
      color: var(--ft-status-success);
    }
  `;

  static override properties = {
    label: { type: String },
    value: { type: String },
    helper: { type: String },
    placeholder: { type: String },
    showLeadingIcon: { type: Boolean, attribute: 'show-leading-icon' },
    showHelper: { type: Boolean, attribute: 'show-helper' },
    required: { type: Boolean, reflect: true },
    state: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare label?: string;
  declare value: string;
  declare helper?: string;
  declare placeholder?: string;
  declare showLeadingIcon: boolean;
  declare showHelper: boolean;
  declare required: boolean;
  declare state: FtTextFieldState;
  declare disabled: boolean;

  constructor() {
    super();
    this.value = '';
    this.showLeadingIcon = false;
    this.showHelper = true;
    this.required = false;
    this.state = 'default';
    this.disabled = false;
  }

  private _onInput(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  override render() {
    const isDisabled = this.disabled || this.state === 'disabled';
    const isError = this.state === 'error';
    const describedBy = this.showHelper && this.helper ? 'helper' : undefined;
    return html`
      <div class="root">
        ${
          this.label
            ? html`<div class="label-row">
                <label for="input">${this.label}</label>
                ${this.required ? html`<span class="req" aria-hidden="true">*</span>` : nothing}
              </div>`
            : nothing
        }
        <div class="field">
          ${
            this.showLeadingIcon
              ? html`<span class="icon" aria-hidden="true"><slot name="icon"></slot></span>`
              : nothing
          }
          <input
            id="input"
            .value=${this.value ?? ''}
            placeholder=${this.placeholder ?? nothing}
            ?disabled=${isDisabled}
            ?required=${this.required}
            aria-required=${this.required ? 'true' : nothing}
            aria-invalid=${isError ? 'true' : nothing}
            aria-describedby=${describedBy ?? nothing}
            @input=${this._onInput}
          />
        </div>
        ${
          this.showHelper && this.helper
            ? html`<span class="helper" id="helper">${this.helper}</span>`
            : nothing
        }
      </div>
    `;
  }
}

if (!customElements.get('ft-text-field')) {
  customElements.define('ft-text-field', FtTextField);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-text-field': FtTextField;
  }
}
