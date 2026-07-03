import { LitElement, html, css, nothing } from 'lit';

// Mirrors Figma "Checkbox Group" (94:237), "Radio Group" (94:251), "Chip Group" (94:261): a group
// label above a stack/row of the corresponding atoms (slotted). Compiled shadow-DOM CSS against --ft-*.

const groupStyles = (row: boolean) => css`
  :host {
    display: block;
    font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
  }
  .root {
    display: flex;
    flex-direction: column;
    gap: var(--ft-space-3);
  }
  .label {
    font-size: var(--ft-font-size-label-small);
    font-weight: var(--ft-font-weight-label-small);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--ft-text-secondary);
  }
  .items {
    display: flex;
    flex-direction: ${row ? css`row` : css`column`};
    flex-wrap: ${row ? css`wrap` : css`nowrap`};
    gap: ${row ? css`var(--ft-space-2)` : css`var(--ft-space-3)`};
  }
`;

class FtGroupBase extends LitElement {
  static override properties = {
    label: { type: String },
  };
  declare label?: string;

  override render() {
    return html`
      <div class="root">
        ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
        <div class="items"><slot></slot></div>
      </div>
    `;
  }
}

export class FtCheckboxGroup extends FtGroupBase {
  static override styles = groupStyles(false);
  constructor() {
    super();
    this.setAttribute('role', 'group');
  }
}
export class FtRadioGroup extends FtGroupBase {
  static override styles = groupStyles(false);
  constructor() {
    super();
    this.setAttribute('role', 'radiogroup');
  }
}
export class FtChipGroup extends FtGroupBase {
  static override styles = groupStyles(true);
  constructor() {
    super();
    this.setAttribute('role', 'group');
  }
}

if (!customElements.get('ft-checkbox-group'))
  customElements.define('ft-checkbox-group', FtCheckboxGroup);
if (!customElements.get('ft-radio-group')) customElements.define('ft-radio-group', FtRadioGroup);
if (!customElements.get('ft-chip-group')) customElements.define('ft-chip-group', FtChipGroup);

declare global {
  interface HTMLElementTagNameMap {
    'ft-checkbox-group': FtCheckboxGroup;
    'ft-radio-group': FtRadioGroup;
    'ft-chip-group': FtChipGroup;
  }
}
