import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { logos, LOGO_NAMES, renderSvg } from '../src/index.js';
import { BrandLogo, Visa } from '../src/react.js';

describe('brand-logos data', () => {
  it('exposes exactly the 9 expected payment/brand marks', () => {
    expect(LOGO_NAMES).toEqual([
      'visa',
      'mastercard',
      'amex',
      'discover',
      'apple-pay',
      'google-pay',
      'app-store',
      'google-play',
      'venmo',
    ]);
  });

  it('every mark has a title, positive viewBox, and non-empty path data', () => {
    for (const name of LOGO_NAMES) {
      const l = logos[name];
      expect(l.title, name).toBeTruthy();
      expect(l.width, name).toBeGreaterThan(0);
      expect(l.height, name).toBeGreaterThan(0);
      expect(l.path.length, name).toBeGreaterThan(10);
    }
  });
});

describe('renderSvg (framework-agnostic)', () => {
  it('is a labelled image by default (uses the brand name)', () => {
    const out = renderSvg('visa');
    expect(out).toContain('role="img"');
    expect(out).toContain('aria-label="Visa"');
    expect(out).toContain('<title>Visa</title>');
    expect(out).toMatch(/viewBox="0 0 \d+ \d+"/);
    expect(out).toContain('fill="currentColor"');
  });

  it('accepts a custom label', () => {
    expect(renderSvg('venmo', { title: 'Pay with Venmo' })).toContain(
      'aria-label="Pay with Venmo"',
    );
  });

  it('is decorative (aria-hidden, no title) when asked', () => {
    const out = renderSvg('mastercard', { decorative: true });
    expect(out).toContain('aria-hidden="true"');
    expect(out).not.toContain('role="img"');
    expect(out).not.toContain('<title>');
  });
});

describe('React components', () => {
  it('BrandLogo renders a labelled SVG', () => {
    const html = renderToStaticMarkup(createElement(BrandLogo, { name: 'discover' }));
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Discover"');
    expect(html).toContain('<title>Discover</title>');
  });

  it('named component renders and can be made decorative', () => {
    const html = renderToStaticMarkup(createElement(Visa, { decorative: true }));
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toContain('role="img"');
  });
});
