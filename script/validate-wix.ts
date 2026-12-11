// Read-only Wix validation: does not create submissions, contacts, or notifications.
import { createClient, ApiKeyStrategy } from '@wix/sdk';
import { submissions } from '@wix/forms';
import { wixSubmission } from '../server/index';
async function main() {
process.loadEnvFile('.env.local');
const client = createClient({ auth: ApiKeyStrategy({ apiKey: process.env.WIX_API_KEY!, siteId: process.env.WIX_SITE_ID! }), modules: { submissions } });
const contact = { name: 'Integration Test', email: 'integration-test@example.com', subject: 'Validation only', message: 'Synthetic data for validation; no submission is created.' };
const quote = { firstName: 'Integration', lastName: 'Test', email: 'integration-test@example.com', phone: '6025550100', streetAddress: '123 Example Street', city: 'Tempe', state: 'AZ', zipCode: '85283', insuranceType: 'both', ticketsOrAccidents: 'no', homeClaims: 'no', ownOrRent: 'own', consent: 'yes', roofYear: '' };
for (const [name, kind, data] of [['contact', 'contact', contact], ['quote-blank-roof', 'quote', quote], ['quote-with-roof', 'quote', { ...quote, roofYear: '2018', dateOfBirth: '1985-04-12' }]] as const) {
  const result = await client.submissions.validateFormSubmission(wixSubmission(kind, data));
  console.log(JSON.stringify({ case: name, result }));
  if (result.violationErrors?.length) process.exitCode = 1;
}
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
