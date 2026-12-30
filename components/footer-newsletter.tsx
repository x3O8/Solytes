'use client';

import { useState, type SyntheticEvent } from 'react';

export function FooterNewsletter() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const email = new FormData(form).get('email');
    setSending(true);
    setStatus('');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (response.ok && result.ok === true) {
        form.reset();
        setStatus('Thanks for subscribing!');
      } else {
        setStatus(result.error || 'Please try again later.');
      }
    } catch {
      setStatus('Could not confirm your subscription. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="footer-signup" onSubmit={submit} aria-labelledby="newsletter-title">
      <div>
        <label id="newsletter-title" htmlFor="footer-email">Subscribe to our newsletter</label>
        <p>Solar care tips, lighting ideas and new products in your inbox.</p>
      </div>
      <div className="signup-fields">
        <input id="footer-email" name="email" type="email" autoComplete="email"
          required maxLength={254} placeholder="Email address" readOnly={sending} />
        <button type="submit" disabled={sending}>{sending ? 'Saving…' : 'Subscribe'}</button>
      </div>
      <output>{status}</output>
    </form>
  );
}
