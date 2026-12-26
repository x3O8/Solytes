// This publishable key only permits form submissions. Never put a secret key here.
const hosted = {
  projectUrl: 'https://dhkoafhyrlmwngivdaqh.supabase.co',
  publishableKey: 'sb_publishable_OIAoHay40LZJRCOe7l2h2g_vUM5E4xC',
};

export const formDatabase = process.env.SUPABASE_URL || process.env.SUPABASE_PUBLISHABLE_KEY
  ? { projectUrl: process.env.SUPABASE_URL, publishableKey: process.env.SUPABASE_PUBLISHABLE_KEY }
  : hosted;
