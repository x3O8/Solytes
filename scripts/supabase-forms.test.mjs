import test from 'node:test';
import assert from 'node:assert/strict';
import { subscribe, saveEnquiry } from '../lib/enquiries.ts';

const db = { projectUrl: 'https://example.supabase.co', publishableKey: 'sb_publishable_example' };
const request = (payload, origin = 'https://www.solytes.com') =>
  new Request('https://www.solytes.com/api/newsletter', {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });

await test('newsletter lowercases email and strips extra fields', async () => {
  const result = await subscribe(request({ email: ' Test@example.com ', extra: true }), db, async (url, init) => {
    assert.equal(url.pathname, '/rest/v1/rpc/subscribe_newsletter');
    assert.equal(init.headers.apikey, db.publishableKey);
    assert.deepEqual(JSON.parse(init.body), { email: 'test@example.com' });
    return Response.json(true);
  });
  assert.equal(result.status, 200);
});

await test('reject invalid addresses, cross-site requests, and unavailable storage', async () => {
  const valid = { email: 'test@example.com' };
  const offline = async () => new Response(null, { status: 500 });
  assert.equal((await subscribe(request({ email: 'test@@example.com' }), db, offline)).status, 400);
  assert.equal((await subscribe(request(valid, 'https://other.example'), db, offline)).status, 403);
  assert.equal((await subscribe(request(valid), {}, offline)).status, 503);
  assert.equal((await subscribe(request(valid), db, offline)).status, 503);
});

await test('enquiry retries use the original submission ID without forwarding secrets', async () => {
  const data = {
    id: '7d874226-27da-4c2e-83ed-d4a9829a1ea4',
    name: 'Example', phone: '+91 90000 00000', interest: 'Cleaning', source: '/panel-cleaning',
  };
  const result = await saveEnquiry(request(data), db, async (url, init) => {
    assert.equal(url.pathname, '/rest/v1/rpc/submit_enquiry');
    assert.equal(JSON.parse(init.body).id, data.id);
    assert.ok(!init.body.includes(db.publishableKey));
    return Response.json(true);
  });
  assert.deepEqual(await result.json(), { ok: true, id: data.id });
});
