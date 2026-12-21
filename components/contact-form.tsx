'use client';

import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { type SyntheticEvent, useRef, useState } from 'react';
import { buildWhatsAppHref } from '@/lib/contact';
import { products } from '@/lib/products';

const NEED_TILES = [
  { id: 'Rooftop solar', label: 'Rooftop solar' },
  { id: 'EPC solar project', label: 'EPC / project' },
  { id: 'Solar lights', label: 'Solar lights' },
  { id: 'Solar panel cleaning', label: 'Panel cleaning' },
  { id: 'General enquiry', label: 'Not sure yet' },
] as const;

const CALLBACK_TIMES = [
  'Now',
  'Today evening',
  'Tomorrow morning',
] as const;

type ContactFormProps = {
  landing?: boolean;
  service?: 'installation' | 'cleaning';
};

export function ContactForm({ landing = false, service }: ContactFormProps) {
  const query = useSearchParams();
  const product = products.find((item) => item.slug === query.get('product'));
  const capacity = query.get('capacity');

  const initialNeed = product
    ? 'Solar lights'
    : query.get('service') === 'epc'
      ? 'EPC solar project'
      : query.get('service') === 'cleaning'
        ? 'Solar panel cleaning'
        : 'Rooftop solar';

  const [selectedNeed, setSelectedNeed] = useState<string>(initialNeed);
  const [selectedProduct, setSelectedProduct] = useState<string>(
    product?.name ?? products[0]?.name ?? 'Solar street lights',
  );
  const [callbackTime, setCallbackTime] = useState<string>(CALLBACK_TIMES[0]);
  const [error, setError] = useState('');
  const [invalidField, setInvalidField] = useState('');
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState('');
  const pending = useRef<{ payload: string; id: string } | null>(null);
  const submitting = useRef(false);

  const cleaning = service === 'cleaning' || (!service && selectedNeed === 'Solar panel cleaning');
  const action = cleaning
    ? 'Request cleaning'
    : service
      ? 'Request a site assessment'
      : 'Get my free quote';
  const computedInterest = cleaning
    ? 'Solar panel cleaning'
    : service === 'installation'
      ? 'Home solar installation / EPC'
      : selectedNeed === 'Solar lights'
        ? selectedProduct
        : selectedNeed === 'Rooftop solar' && capacity
          ? `Rooftop solar - ${capacity} kW estimate`
          : selectedNeed;

  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    setSuccess('');
    const data = new FormData(event.currentTarget);
    const field = (name: string) => {
      const value = data.get(name);
      return typeof value === 'string' ? value.trim() : '';
    };
    const name = field('name');
    const phone = field('phone');
    const email = field('email');
    const note = field('message');
    const location = field('location');

    if (!name || !phone) {
      const missing = !name ? 'name' : 'phone';
      setInvalidField(missing);
      setError('Please enter your name and phone number so we can call you.');
      (event.currentTarget.elements.namedItem(missing) as HTMLElement)?.focus();
      return;
    }
    if ((service || cleaning) && !location) {
      setInvalidField('location');
      setError('Enter the town or locality for your visit.');
      (form.elements.namedItem('location') as HTMLElement)?.focus();
      return;
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      setInvalidField('email');
      setError('Enter a valid email address or leave it blank.');
      (event.currentTarget.elements.namedItem('email') as HTMLElement)?.focus();
      return;
    }

    setError('');
    setInvalidField('');
    const message = [
      location && `Location: ${location}`,
      note,
      `Preferred callback: ${callbackTime}`,
    ].filter(Boolean).join('\n');

    const payload = {
      name,
      phone,
      email,
      interest: computedInterest,
      message,
      source: window.location.pathname,
    };
    const serialized = JSON.stringify(payload);
    if (pending.current?.payload !== serialized) {
      pending.current = { payload: serialized, id: crypto.randomUUID() };
    }
    submitting.current = true;
    setSending(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, id: pending.current.id }),
        signal: AbortSignal.timeout(25000),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };
      if (!response.ok || result.ok !== true) {
        throw new Error(
          result.error || 'Your request could not be saved. Please try again.',
        );
      }
      form.reset();
      pending.current = null;
      setSuccess(
        `Thank you, ${name}! We've received your request for ${computedInterest} (preferred callback: ${callbackTime}).`,
      );
    } catch (failure) {
      setError(
        failure instanceof Error &&
          failure.name !== 'TimeoutError' &&
          failure.name !== 'TypeError'
          ? failure.message
          : 'We could not confirm your request was saved. Your details are still here; please try again or message us on WhatsApp.',
      );
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  const waHref = buildWhatsAppHref(
    `Hi Solytes, I'd like a free quote for ${computedInterest}. Preferred callback: ${callbackTime}.`,
  );

  return (
    <form
      className={`contact-form ${landing ? 'contact-form-landing' : ''}`}
      onSubmit={submit}
      aria-busy={sending}
      noValidate
      aria-describedby="contact-form-note contact-form-error"
    >
      {service ? (
        <h2 className="contact-form-title">{action}</h2>
      ) : (
        <h3 className="contact-form-title">{action}</h3>
      )}
      <div className="form-row">
        <label>
          Name
          <input
            disabled={sending}
            name="name"
            maxLength={120}
            aria-invalid={invalidField === 'name' || undefined}
            aria-describedby={
              invalidField === 'name' ? 'contact-form-error' : undefined
            }
            required
            autoComplete="name"
            placeholder="Your name"
          />
        </label>
        <label>
          Phone
          <input
            disabled={sending}
            name="phone"
            maxLength={40}
            type="tel"
            inputMode="tel"
            aria-invalid={invalidField === 'phone' || undefined}
            aria-describedby={
              invalidField === 'phone' ? 'contact-form-error' : undefined
            }
            required
            autoComplete="tel"
            placeholder="10-digit mobile number"
          />
        </label>
      </div>

      {!service && (
        <fieldset className="form-need-fieldset" disabled={sending}>
          <legend>What do you need?</legend>
          <div className="form-need-grid">
            {NEED_TILES.map((tile) => (
              <button
                key={tile.id}
                type="button"
                className={selectedNeed === tile.id ? 'is-active' : undefined}
                aria-pressed={selectedNeed === tile.id}
                onClick={() => setSelectedNeed(tile.id)}
              >
                {tile.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {service || cleaning ? (
        <label>
          Site location
          <input
            name="location"
            disabled={sending}
            required
            maxLength={120}
            placeholder="Town or locality"
            autoComplete="address-level2"
            aria-invalid={invalidField === 'location' || undefined}
            aria-describedby={invalidField === 'location' ? 'contact-form-error' : undefined}
          />
        </label>
      ) : null}

      {!service && selectedNeed === 'Solar lights' ? (
        <label>
          Which light? <small>(optional)</small>
          <select
            disabled={sending}
            value={selectedProduct}
            onChange={(event) => setSelectedProduct(event.target.value)}
          >
            <option>Not sure — help me choose</option>
            {products.map((item) => (
              <option key={item.slug}>{item.name}</option>
            ))}
          </select>
        </label>
      ) : null}

      <fieldset className="form-need-fieldset" disabled={sending}>
        <legend>Preferred callback time</legend>
        <div className="form-callback-row">
          {CALLBACK_TIMES.map((slot) => (
            <button
              key={slot}
              type="button"
              className={callbackTime === slot ? 'is-active' : undefined}
              aria-pressed={callbackTime === slot}
              onClick={() => setCallbackTime(slot)}
            >
              {slot}
            </button>
          ))}
        </div>
      </fieldset>

      <label>
        Email <small>(optional)</small>
        <input
          disabled={sending}
          name="email"
          maxLength={254}
          aria-invalid={invalidField === 'email' || undefined}
          aria-describedby={
            invalidField === 'email' ? 'contact-form-error' : undefined
          }
          type="email"
          autoComplete="email"
          placeholder="Email address"
        />
      </label>

      <label>
        Site details <small>(optional)</small>
        <textarea
          disabled={sending}
          name="message"
          maxLength={4800}
          rows={3}
          placeholder={
            cleaning
              ? 'Number of panels, roof access and preferred visit date.'
              : service
                ? 'Monthly electricity use or bill amount, roof type and available space.'
                : 'Location, quantity or monthly electricity bill.'
          }
        />
      </label>

      <div className="form-submit-row">
        <button className="button button-dark" type="submit" disabled={sending}>
          {sending ? 'Sending request...' : action}{' '}
          <ArrowRight size={17} />
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="form-wa-link"
        >
          <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
        </a>
      </div>

      <p id="contact-form-note">
        Your submitted details are stored by SOLYTES to respond to your enquiry.
      </p>

      {success ? (
        <output aria-live="polite" className="form-success-card">
          <CheckCircle2 size={18} aria-hidden="true" />
          <div>
            <strong>{success}</strong>
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              Need a faster answer? Chat on WhatsApp →
            </a>
          </div>
        </output>
      ) : null}

      <output aria-live="polite" id="contact-form-error" className="form-error">
        {error}
      </output>
    </form>
  );
}
