import { describe, expect, it } from 'bun:test';
import { cleanLink, parsePage } from './pageImport';

describe('reading a page', () => {
  it('prefers the product data', () => {
    const html = `<title>Shop</title><meta property="og:title" content="Old">
      <script type="application/ld+json">{"@graph":[{"@type":"Thing"},{"@type":["Product"],"name":"Soy &amp; Oak","description":"<p>Hand  poured</p>","offers":[{"price":24,"priceCurrency":"USD"}]}]}</script>`;
    expect(parsePage(html)).toEqual({ name: 'Soy & Oak', about: 'Hand poured', price: '24 USD' });
  });
  it('falls back to meta tags in any order, and survives broken data', () => {
    const html = `<script type="application/ld+json">{oops</script><meta content='Tea &#39;n&#39; more' property='og:title'><meta name="description" content="We sell tea">`;
    expect(parsePage(html)).toEqual({ name: "Tea 'n' more", about: 'We sell tea', price: '' });
  });
  it('gives empty text for an empty page', () => {
    expect(parsePage('')).toEqual({ name: '', about: '', price: '' });
  });
  it('accepts normal addresses only', () => {
    expect(cleanLink(' shop.com/p?x=1 ')).toBe('https://shop.com/p?x=1');
    expect(cleanLink('http://shop.com')).toBe('https://shop.com');
    for (const bad of ['', 'hello', 'javascript:alert(1)', 'file:///etc', '192.168.1.1', 'localhost:3000']) expect(cleanLink(bad)).toBeNull();
  });
});
