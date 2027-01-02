// Reads the name, description and price a public page gives about itself, so the
// user does not have to type them. Runs on the phone; nothing is sent to us.
//
// parsePage has no React Native imports, so it runs under `bun test`.

export interface PageDetails {
  name: string;
  about: string;
  price: string;
}

const TIMEOUT_MS = 12_000;
const MAX_CHARS = 1_500_000;

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s: string): string =>
  s
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (all, e: string) => {
      if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? all;
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : all;
    })
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Adds https:// and refuses anything that is not a normal web address. */
export function cleanLink(input: string): string | null {
  const text = input.trim();
  const url = /^https?:\/\//i.test(text) ? text.replace(/^http:/i, 'https:') : `https://${text}`;
  return /^https:\/\/([a-z0-9-]+\.)+[a-z]{2,}([/?#:][^\s]*)?$/i.test(url) ? url : null;
}

function findProduct(node: unknown): Record<string, unknown> | null {
  if (Array.isArray(node)) {
    for (const n of node) {
      const hit = findProduct(n);
      if (hit) return hit;
    }
    return null;
  }
  if (!node || typeof node !== 'object') return null;
  const o = node as Record<string, unknown>;
  if ([o['@type']].flat().includes('Product')) return o;
  return findProduct(o['@graph']);
}

export function parsePage(html: string): PageDetails {
  const meta = new Map<string, string>();
  for (const tag of html.match(/<meta\s[^>]*>/gi) || []) {
    const attr = (n: string) => {
      const m = tag.match(new RegExp(`\\s${n}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
      return m ? (m[1] ?? m[2]) : '';
    };
    const k = (attr('property') || attr('name')).toLowerCase();
    if (k && !meta.has(k)) meta.set(k, decode(attr('content')));
  }
  let product: Record<string, unknown> | null = null;
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      product = product || findProduct(JSON.parse(m[1]));
    } catch {
      // Broken data on the page: the other tags are still used.
    }
  }
  const text = (v: unknown) => (typeof v === 'string' || typeof v === 'number' ? decode(String(v)) : '');
  const offer = ([product?.offers].flat()[0] || {}) as Record<string, unknown>;
  const amount = text(offer.price ?? offer.lowPrice) || meta.get('product:price:amount') || meta.get('og:price:amount') || '';
  const currency = text(offer.priceCurrency) || meta.get('product:price:currency') || meta.get('og:price:currency') || '';
  return {
    name: text(product?.name) || meta.get('og:title') || decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || ''),
    about: (text(product?.description) || meta.get('og:description') || meta.get('description') || '').slice(0, 600),
    price: amount ? `${amount} ${currency}`.trim() : '',
  };
}

export async function importPage(link: string): Promise<PageDetails> {
  const url = cleanLink(link);
  if (!url) throw new Error('Please enter a full web address, like shop.com/product.');
  const control = new AbortController();
  const timer = setTimeout(() => control.abort(), TIMEOUT_MS);
  let html: string;
  try {
    const res = await fetch(url, { signal: control.signal, headers: { Accept: 'text/html' } });
    if (!res.ok) throw new Error(String(res.status));
    html = (await res.text()).slice(0, MAX_CHARS);
  } catch {
    throw new Error('This page could not be read. You can type the details instead.');
  } finally {
    clearTimeout(timer);
  }
  const details = parsePage(html);
  if (!details.name && !details.about) throw new Error('This page does not describe itself. You can type the details instead.');
  return details;
}
