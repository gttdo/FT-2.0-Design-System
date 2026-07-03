import { LitElement, html, css, svg } from 'lit';

// Mirrors the React FileUploader and Figma component "File Uploader" (node 96:258). A dashed drop zone
// with an accent icon badge, a primary prompt and a hint. Click or drag-and-drop; wraps a hidden file
// input. Emits a `files` CustomEvent with `File[]`. Compiled shadow-DOM.

export class FtFileUploader extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .zone {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--ft-space-2);
      padding: var(--ft-space-8) var(--ft-space-5);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface);
      text-align: center;
      cursor: pointer;
      box-shadow: inset 0 0 0 1px var(--ft-border-strong);
      transition: box-shadow 120ms ease;
    }
    .zone.over,
    .zone:focus-within {
      box-shadow: inset 0 0 0 2px var(--ft-accent-default);
    }
    :host([disabled]) .zone {
      cursor: not-allowed;
      opacity: 0.6;
      box-shadow: inset 0 0 0 1px var(--ft-border-subtle);
    }
    .badge {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: var(--ft-radius-full);
      background: var(--ft-accent-subtle);
      color: var(--ft-accent-default);
    }
    .primary {
      font-size: var(--ft-font-size-body-medium);
      font-weight: 500;
      color: var(--ft-text-primary);
    }
    .hint {
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-tertiary);
    }
    input {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  `;

  static override properties = {
    label: { type: String },
    hint: { type: String },
    accept: { type: String },
    multiple: { type: Boolean },
    disabled: { type: Boolean, reflect: true },
    _over: { state: true },
  };
  declare label: string;
  declare hint: string;
  declare accept?: string;
  declare multiple: boolean;
  declare disabled: boolean;
  declare _over: boolean;

  constructor() {
    super();
    this.label = 'Drag & drop, or browse';
    this.hint = 'PNG, JPG, or PDF';
    this.multiple = false;
    this.disabled = false;
    this._over = false;
  }

  private _emit(list: FileList | null) {
    if (list && list.length)
      this.dispatchEvent(
        new CustomEvent('files', {
          detail: { files: Array.from(list) },
          bubbles: true,
          composed: true,
        }),
      );
  }

  override render() {
    // A <label> is the accessible drop zone: clicking opens the picker natively and its focusable
    // input carries the accessible name and keyboard activation — no nested-interactive wrapper.
    return html`<label
      class="zone ${this._over ? 'over' : ''}"
      @dragover=${(e: DragEvent) => {
        if (this.disabled) return;
        e.preventDefault();
        this._over = true;
      }}
      @dragleave=${() => (this._over = false)}
      @drop=${(e: DragEvent) => {
        if (this.disabled) return;
        e.preventDefault();
        this._over = false;
        this._emit(e.dataTransfer?.files ?? null);
      }}
    >
      <span class="badge" aria-hidden="true">
        ${svg`<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 16V4m0 0 4 4m-4-4-4 4M5 20h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`}
      </span>
      <span class="primary">${this.label}</span>
      <span class="hint">${this.hint}</span>
      <input
        type="file"
        accept=${this.accept ?? ''}
        ?multiple=${this.multiple}
        ?disabled=${this.disabled}
        aria-label=${this.label}
        @change=${(e: Event) => this._emit((e.target as HTMLInputElement).files)}
      />
    </label>`;
  }
}

if (!customElements.get('ft-file-uploader'))
  customElements.define('ft-file-uploader', FtFileUploader);

declare global {
  interface HTMLElementTagNameMap {
    'ft-file-uploader': FtFileUploader;
  }
}
