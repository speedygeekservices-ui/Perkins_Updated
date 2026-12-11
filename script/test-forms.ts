import assert from 'node:assert/strict';
import worker, { wixSubmission } from '../server/index';

async function main() {
const cache = new Map<string, Response>();
Object.assign(globalThis, { caches: { open: async () => ({ match: async (r: Request) => cache.get(r.url)?.clone(), put: async (r: Request, response: Response) => { cache.set(r.url, response.clone()); } }) } });
const env = { WIX_API_KEY: 'test-only', WIX_SITE_ID: 'test-only' };
let upstreamStatus = 200;
let savedStatus = 'CONFIRMED';
let calls = 0;
globalThis.fetch = async () => { calls++; return new Response(JSON.stringify({ submission: { id: 'test-only', status: savedStatus } }), { status: upstreamStatus, headers: { 'Content-Type': 'application/json' } }); };
const contact = { name: 'Test Person', email: 'test@example.com', subject: 'Test', message: 'Synthetic test' };
const quote = { firstName: 'Test', lastName: 'Person', email: 'test@example.com', phone: '(602) 555-0100', streetAddress: '123 Example Street', city: 'Tempe', zipCode: '85283', insuranceType: 'both', consent: 'yes', roofYear: '', ticketsOrAccidents: 'no', homeClaims: 'no', ownOrRent: 'own' };
async function post(path: string, body: unknown) {
  return worker.fetch(new Request(`https://test.invalid/api/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.1' }, body: JSON.stringify(body) }), env);
}
for (const invalid of [null, [], 123, { ...contact, message: ' ' }, { ...contact, email: 'bad' }, { ...contact, phone: '123' }]) {
  cache.clear(); assert.equal((await post('contact', invalid)).status, 400);
}
for (const invalid of [{ ...quote, consent: '' }, { ...quote, lastName: '' }, { ...quote, roofYear: '0' }, { ...quote, dateOfBirth: '2000-02-30' }, { ...quote, insuranceType: 'invalid' }]) {
  cache.clear(); assert.equal((await post('quote', invalid)).status, 400);
}
assert.equal(calls, 0, 'Invalid data must never reach Wix');
const mapped: Record<string, unknown> = wixSubmission('quote', quote).submissions;
assert.equal(mapped.phone_4f34, '+16025550100');
assert.equal('number_bfe3' in mapped, false);
assert.equal(mapped.form_field_0fae, true);
cache.clear(); assert.equal((await post('contact', contact)).status, 200);
cache.clear(); assert.equal((await post('quote', quote)).status, 200);
cache.clear(); upstreamStatus = 400;
assert.equal((await post('contact', contact)).status, 502);
upstreamStatus = 200;
assert.equal((await post('contact', contact)).status, 200, 'Retry should work after downstream failure');
cache.clear(); savedStatus = 'PENDING';
assert.equal((await post('contact', contact)).status, 502, 'Unconfirmed Wix result must not report success');
savedStatus = 'CONFIRMED'; cache.clear();
for (let i = 0; i < 5; i++) assert.equal((await post('contact', contact)).status, 200);
assert.equal((await post('contact', contact)).status, 429);
assert.equal((await post('quote', quote)).status, 200, 'Contact limit must not block quote form');
console.log('Form regression checks passed: validation, mapping, confirmed receipt, failures, retries, and rate limiting. No network requests sent.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
