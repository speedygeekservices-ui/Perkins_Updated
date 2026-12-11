import { createClient, ApiKeyStrategy } from '@wix/sdk';
import { forms } from '@wix/forms';
process.loadEnvFile('.env.local');
const client = createClient({ auth: ApiKeyStrategy({ apiKey: process.env.WIX_API_KEY, siteId: process.env.WIX_SITE_ID }), modules: { forms } });
for (const id of ['a5fe0f87-11c8-4b86-9982-5899e1b4fe5a', '4413b814-5f59-4a3a-b1b9-b55591204483']) {
  try {
    const form = await client.forms.getForm(id);
    console.log(JSON.stringify({ id, name: form.name, enabled: form.enabled, fields: form.fields?.filter(f => f.target).map(f => ({ target: f.target, validation: f.validation })) }));
    const automationId = form.extendedFields?.namespaces?.['@forms/form-app']?.automationId;
    if (automationId) {
      const response = await fetch(`https://www.wixapis.com/automations-service/v2/automations/${automationId}`, { headers: { Authorization: process.env.WIX_API_KEY, 'wix-site-id': process.env.WIX_SITE_ID } });
      console.log(JSON.stringify({ automationId, status: response.status, result: await response.json() }));
    }
  }
  catch (error) { console.log(JSON.stringify({ formId: id, error: error.message })); process.exitCode = 1; }
}
