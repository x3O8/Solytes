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
    <section className="shell newsletter-meadow" aria-label="Solytes newsletter">
      <form className="footer-signup" onSubmit={submit}>
        <label htmlFor="footer-email">The Solytes newsletter</label>
        <p>Get seasonal panel care tips, lighting ideas and new product announcements.</p>
        <div>
          <input id="footer-email" name="email" type="email" autoComplete="email"
            required maxLength={254} placeholder="Email address" readOnly={sending} />
          <button type="submit" disabled={sending}>{sending ? 'Saving…' : 'Subscribe'}</button>
        </div>
        <output>{status}</output>
      </form>
    </section>
  );
}
