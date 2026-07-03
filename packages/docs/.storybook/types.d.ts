// NOTE: keep this file a *script* (no top-level import/export) so the ambient module
// declarations below stay global.

// Side-effect CSS imports (Vite handles these at runtime; TS just needs the declaration).
declare module '*.css';
declare module '@ft/tokens/css';

// Allow the <ft-button> web component in JSX (used by its Storybook story).
declare namespace JSX {
  interface IntrinsicElements {
    'ft-button': {
      size?: 'medium' | 'small';
      variant?: 'primary' | 'secondary' | 'ghost';
      state?: 'default' | 'hover' | 'disabled' | 'focus';
      label?: string;
      'show-icon'?: '';
      slot?: string;
      onClick?: (e: unknown) => void;
      children?: unknown;
      key?: string | number;
    };
    'ft-text-field': {
      label?: string;
      value?: string;
      helper?: string;
      placeholder?: string;
      state?: 'default' | 'focus' | 'filled' | 'error' | 'success' | 'disabled';
      required?: boolean;
      'show-leading-icon'?: '';
      'show-helper'?: boolean;
      children?: unknown;
      key?: string | number;
    };
    'ft-checkbox': {
      label?: string;
      selected?: 'unchecked' | 'checked' | 'indeterminate';
      state?: 'default' | 'disabled' | 'focus';
      key?: string | number;
    };
    'ft-radio': {
      label?: string;
      selected?: boolean;
      state?: 'default' | 'disabled' | 'focus';
      name?: string;
      value?: string;
      key?: string | number;
    };
    'ft-switch': {
      label?: string;
      value?: boolean;
      state?: 'default' | 'disabled' | 'focus';
      slot?: string;
      'aria-label'?: string;
      key?: string | number;
    };
    'ft-badge': {
      label?: string;
      type?: 'neutral' | 'success' | 'error' | 'warning' | 'info';
      emphasis?: 'subtle' | 'solid';
      'show-icon'?: '';
      children?: unknown;
      key?: string | number;
    };
    'ft-icon-button': {
      label?: string;
      variant?: 'primary' | 'secondary' | 'ghost';
      state?: 'default' | 'disabled' | 'focus';
      children?: unknown;
      key?: string | number;
    };
    'ft-chip': {
      label?: string;
      selected?: boolean;
      state?: 'default' | 'disabled' | 'focus';
      'show-icon'?: '';
      children?: unknown;
      key?: string | number;
    };
    'ft-avatar': {
      type?: 'initials' | 'icon';
      size?: 'small' | 'medium' | 'large';
      initials?: string;
      label?: string;
      children?: unknown;
      key?: string | number;
    };
    'ft-status-dot': {
      type?: 'neutral' | 'success' | 'error' | 'warning' | 'info';
      label?: string;
      key?: string | number;
    };
    'ft-progress': {
      type?: 'linear' | 'circular';
      value?: number;
      'aria-label'?: string;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-slider': {
      value?: number;
      min?: number;
      max?: number;
      step?: number;
      state?: 'default' | 'disabled';
      label?: string;
      key?: string | number;
    };
    'ft-select': {
      label?: string;
      value?: string;
      helper?: string;
      'show-helper'?: boolean;
      required?: boolean;
      state?: 'default' | 'focus' | 'filled' | 'error' | 'success' | 'disabled';
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-notification-banner': {
      type?: 'info' | 'success' | 'warning' | 'error';
      message?: string;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-segmented-control': {
      value?: string;
      label?: string;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-checkbox-group': { label?: string; children?: unknown; key?: string | number };
    'ft-radio-group': { label?: string; children?: unknown; key?: string | number };
    'ft-chip-group': { label?: string; children?: unknown; key?: string | number };
    'ft-breadcrumbs': { ref?: import('react').Ref<HTMLElement>; key?: string | number };
    'ft-pagination': { page?: number; count?: number; key?: string | number };
    'ft-stepper': {
      value?: number;
      min?: number;
      max?: number;
      step?: number;
      label?: string;
      key?: string | number;
    };
    'ft-kpi': {
      label?: string;
      value?: string;
      delta?: string;
      'delta-type'?: 'positive' | 'negative' | 'neutral';
      key?: string | number;
    };
    'ft-empty-state': {
      heading?: string;
      message?: string;
      children?: unknown;
      key?: string | number;
    };
    'ft-tooltip': { label?: string; children?: unknown; key?: string | number };
    'ft-tabs': {
      value?: string;
      label?: string;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-accordion': { heading?: string; body?: string; expanded?: boolean; key?: string | number };
    'ft-search-field': {
      value?: string;
      placeholder?: string;
      label?: string;
      key?: string | number;
    };
    'ft-toast': { message?: string; action?: string; children?: unknown; key?: string | number };
    'ft-menu': { label?: string; ref?: import('react').Ref<HTMLElement>; key?: string | number };
    'ft-modal': {
      open?: boolean;
      heading?: string;
      children?: unknown;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-coach-tip': { heading?: string; body?: string; children?: unknown; key?: string | number };
    'ft-mobile-top-app-bar': {
      heading?: string;
      back?: boolean;
      children?: unknown;
      key?: string | number;
    };
    'ft-mobile-bottom-nav': {
      value?: string;
      label?: string;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-calendar': {
      value?: string;
      month?: string;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-date-picker': {
      label?: string;
      value?: string;
      helper?: string;
      placeholder?: string;
      disabled?: boolean;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-bottom-sheet': {
      open?: boolean;
      heading?: string;
      children?: unknown;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-file-uploader': {
      label?: string;
      hint?: string;
      accept?: string;
      multiple?: boolean;
      disabled?: boolean;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-card': {
      variant?: 'elevated' | 'outlined';
      style?: import('react').CSSProperties;
      children?: unknown;
      key?: string | number;
    };
    'ft-section-header': {
      heading?: string;
      subtitle?: string;
      children?: unknown;
      key?: string | number;
    };
    'ft-account-card': {
      meta?: string;
      name?: string;
      'balance-label'?: string;
      balance?: string;
      children?: unknown;
      key?: string | number;
    };
    'ft-transaction-row': {
      merchant?: string;
      meta?: string;
      amount?: string;
      'amount-type'?: 'default' | 'positive';
      children?: unknown;
      key?: string | number;
    };
    'ft-transaction-list': {
      heading?: string;
      subtitle?: string;
      children?: unknown;
      ref?: import('react').Ref<HTMLElement>;
      key?: string | number;
    };
    'ft-top-navigation-bar': {
      label?: string;
      children?: unknown;
      ref?: import('react').Ref<HTMLElement>;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-data-table': {
      caption?: string;
      ref?: import('react').Ref<HTMLElement>;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-rate-card': {
      eyebrow?: string;
      rate?: string;
      unit?: string;
      detail?: string;
      children?: unknown;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-footer': {
      tagline?: string;
      legal?: string;
      children?: unknown;
      ref?: import('react').Ref<HTMLElement>;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-sidebar': {
      label?: string;
      children?: unknown;
      ref?: import('react').Ref<HTMLElement>;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-hero': {
      eyebrow?: string;
      headline?: string;
      subtext?: string;
      children?: unknown;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-settings-list': {
      children?: unknown;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-settings-list-item': {
      heading?: string;
      description?: string;
      value?: string;
      href?: string;
      children?: unknown;
      key?: string | number;
    };
    'ft-kpi-row': {
      ref?: import('react').Ref<HTMLElement>;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-product-card': {
      eyebrow?: string;
      heading?: string;
      description?: string;
      rate?: string;
      unit?: string;
      children?: unknown;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-article-card': {
      meta?: string;
      heading?: string;
      excerpt?: string;
      href?: string;
      'link-label'?: string;
      children?: unknown;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-tabs-panel': {
      value?: string;
      label?: string;
      children?: unknown;
      ref?: import('react').Ref<HTMLElement>;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
    'ft-form': {
      heading?: string;
      description?: string;
      children?: unknown;
      style?: import('react').CSSProperties;
      key?: string | number;
    };
  }
}
