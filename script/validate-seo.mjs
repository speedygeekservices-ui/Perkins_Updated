import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import app from '../dist/server/index.js';
const origin = 'https://www.theperkinsagencyaz.com';
const get = (path, method = 'GET') => app.fetch(new Request(new URL(path, origin), { method, headers: { Accept: 'text/html' } }), {});
const sitemap = await (await get('/sitemap.xml')).text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert(urls.length > 15);
const titles = new Set();
const descriptions = new Set();
const headings = new Set();
let linkCount = 0;
for (const url of urls) {
  const response = await get(url);
  assert.equal(response.status, 200, url);
  assert.equal(response.headers.get('cache-control'), 'no-cache');
  const html = await response.text();
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(match => match[1].replace(/<[^>]+>/g, '').trim());
  assert(title && !titles.has(title), `Duplicate/missing title: ${url}`); titles.add(title);
  assert(description && !descriptions.has(description), `Duplicate/missing description: ${url}`); descriptions.add(description);
  assert.equal(h1.length, 1, url);
  assert(!headings.has(h1[0]), `Duplicate H1: ${url}`); headings.add(h1[0]);
  assert(html.includes(`<link rel="canonical" href="${url}">`), url);
  assert(!html.includes('content="noindex'), url);
  const scripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert(scripts.length, url);
  for (const script of scripts) { const schema = JSON.parse(script[1]); assert(schema['@context']); }
  for (const match of html.matchAll(/href="(\/[^"#?]*)[^" ]*"/g)) {
    const target = match[1];
    assert.equal((await get(target)).status, 200, `${url} links to ${target}`);
    linkCount++;
  }
}
assert.equal((await get('/missing-page')).status, 404);
assert((await (await get('/missing-page')).text()).includes('noindex'));
assert.equal((await get('/contact', 'HEAD')).status, 200);
for (const path of ['/insurance/', '/insurance/index.html', '/index.html']) assert.equal((await get(path)).status, 301);
const redirect = await app.fetch(new Request('http://theperkinsagencyaz.com/insurance/?utm_source=test'), {});
assert.equal(redirect.headers.get('location'), `${origin}/insurance?utm_source=test`);
assert((await (await get('/robots.txt')).text()).includes(`${origin}/sitemap.xml`));
assert(!urls.some(url => /404|disclosures/.test(url)));
// Crawlers and link checkers may omit Accept or send */*. Known routes
// must resolve independently of content negotiation, including HEAD.
for (const url of urls) {
  for (const accept of [undefined, '*/*', 'text/html']) {
    for (const method of ['GET', 'HEAD']) {
      const response = await app.fetch(new Request(url, { method, headers: accept ? { Accept: accept } : {} }), {});
      assert.equal(response.status, 200, `${method} ${url} Accept=${accept}`);
      assert(response.headers.get('content-type')?.includes('text/html'));
      if (method === 'HEAD') assert.equal(await response.text(), '');
    }
  }
}
for (const accept of [undefined, '*/*', 'text/html']) {
  const response = await app.fetch(new Request(origin + '/missing-page', { headers: accept ? { Accept: accept } : {} }), {});
  assert.equal(response.status, 404);
}
const office = await (await get('/locations/tempe-az')).text();
assert(office.includes('Mountain America Stadium'));
for (const name of ['asu-stadium', 'tempe-town-lake']) {
  for (const size of [640, 1200]) assert.equal((await get(`/images/tempe/${name}-${size}.webp`)).status, 200);
}
assert.equal((await get('/api/contact')).status, 405);
assert.equal((await get('/api/quote')).status, 405);
console.log(`PASS: ${urls.length} indexable pages; ${linkCount} internal links; unique metadata/H1; JSON-LD parsing; canonical URLs; robots; sitemap; redirects; 404; HEAD; API method guards.`);
