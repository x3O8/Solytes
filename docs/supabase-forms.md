# Solytes forms

[Project dashboard](https://supabase.com/dashboard/project/dhkoafhyrlmwngivdaqh) · Mumbai

In Table Editor select the **solytes_private** schema. The enquiries table receives contact, installation and cleaning requests. The newsletter_subscribers table stores email addresses and subscription times. The website does not send campaigns. Exclude rows with a non-null unsubscribed_at when exporting to a mailing provider. A duplicate signup leaves the original consent record unchanged.

The public API functions submit_enquiry and subscribe_newsletter accept inserts only. Enquiry retries use the same UUID. Signups use the lowercased email address as the primary key. Keep solytes_private out of the Data API exposed schemas. The project URL and publishable key are in lib/form-database.ts. Override both SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY together for a separate environment. Never use an admin key there.

The schema migration in supabase/migrations has already run in the Mumbai project. Apply it once to a fresh project before pointing a preview deployment there. Use the project’s own publishable key. Run the local tests with Node 22.13 or later.

    node --experimental-strip-types --test scripts/enquiries.test.mjs scripts/supabase-forms.test.mjs

Deployment smoke test
1. Submit a test contact request and check the new row under enquiries.
2. Subscribe twice with the same controlled email address and check for one subscriber.
3. Confirm a malformed address shows an error and remove the test records.

The quote basket still opens WhatsApp. The catalog remains in lib/products.ts. The old Google Sheets receiver is retained for legacy integrations. The hosted configuration writes to Supabase and does not duplicate rows into Sheets.
