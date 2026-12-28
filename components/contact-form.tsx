'use client';

import { ArrowRight, CheckCircle2, ChevronDown, Mail, MessageCircle, Phone } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { type SyntheticEvent, useRef, useState } from 'react';
import { buildWhatsAppHref } from '@/lib/contact';
import { products } from '@/lib/products';
import Image from './optimized-image';
import { CleaningLocation } from '@/components/cleaning-location';
import styles from './contact-form.module.css';

const TOPICS = [
  { id: 'Rooftop solar', label: 'Rooftop solar' },
  { id: 'EPC solar project', label: 'Solar EPC projects' },
  { id: 'Solar lights', label: 'Solar lights' },
  { id: 'Solar panel cleaning', label: 'Panel cleaning & maintenance' },
  { id: 'General enquiry', label: 'General enquiry' },
] as const;

const CALLBACK_TIMES = [
  'Any time',
  'This evening',
  'Tomorrow morning',
] as const;

type ContactFormProps = {
  landing?: boolean;
  service?: 'installation' | 'cleaning';
};

export function ContactForm({ landing, service }: ContactFormProps) {
  const query = useSearchParams();
  const product = products.find((item) => item.slug === query.get('product'));
  const capacity = query.get('capacity');

  const initialNeed = product
    ? 'Solar lights'
    : query.get('service') === 'epc'
      ? 'EPC solar project'
      : query.get('service') === 'cleaning'
        ? 'Solar panel cleaning'
        : capacity || query.get('service') === 'solar'
          ? 'Rooftop solar'
          : 'General enquiry';

  const [selectedNeed, setSelectedNeed] = useState<string>(initialNeed);
  const [selectedProduct, setSelectedProduct] = useState<string>(
    product?.name ?? '',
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
    ? 'Request panel care'
    : service
      ? 'Request a site assessment'
      : selectedNeed === 'General enquiry' ? 'Send enquiry' : 'Get a free quote';
  const computedInterest = cleaning
    ? 'Solar panel cleaning'
    : service === 'installation'
      ? 'Home solar installation / EPC'
      : selectedNeed === 'Solar lights'
        ? selectedProduct || 'Solar lights'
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
      const details = form.querySelector('details');
      if (details) details.open = true;
      setInvalidField('email');
      setError('Enter a valid email address or leave it blank.');
      (event.currentTarget.elements.namedItem('email') as HTMLElement)?.focus();
      return;
    }

    setError('');
    setInvalidField('');
    const site = cleaning && /^-?\d{1,2}\.\d{6}, -?\d{1,3}\.\d{6}$/.test(location)
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`
      : location;
    const message = [
      site && `Location: ${site}`,
      note,
      `Preferred callback: ${callbackTime}`,
    ].filter(Boolean).join('\n');

    const payload = {
      name,
      phone,
      email,
      interest: cleaning ? field('panelCare') || computedInterest : computedInterest,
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
        `Thanks, ${name}. We’ve received your enquiry and will call you back.`,
      );
    } catch (failure) {
      setError(
        failure instanceof Error &&
          failure.name !== 'TimeoutError' &&
          failure.name !== 'TypeError'
          ? failure.message
          : 'We could not confirm your request was saved. Your details are still here. Please try again or message us on WhatsApp.',
      );
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  const waHref = buildWhatsAppHref(
    computedInterest === 'General enquiry'
      ? 'Hi Solytes, I have a question about solar.'
      : `Hi Solytes, I’d like to discuss ${computedInterest}. Please call me back (${callbackTime}).`,
  );

  return (
    <form
      className={styles.form}
      onSubmit={submit}
      aria-busy={sending}
      noValidate
      aria-describedby="contact-form-note contact-form-error"
    >
      {landing ? <h3>Request a call</h3> : <h2>{service ? action : 'Request a call'}</h2>}
      <div className={styles.row}>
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
            placeholder="Mobile no."
          />
        </label>
      </div>

      {!service && (
        <label>
          How can we help?
          <select
            disabled={sending}
            value={selectedNeed}
            onChange={(event) => setSelectedNeed(event.target.value)}
          >
            {TOPICS.map(({ id, label }) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>
        </label>
      )}

      {cleaning ? (
        <>
          <label>
            What do your panels need?
            <select name="panelCare" disabled={sending}>
              <option value="Solar panel cleaning">Cleaning</option>
              <option value="Solar panel maintenance">Maintenance check</option>
              <option value="Solar panel cleaning and maintenance">Cleaning and maintenance</option>
            </select>
          </label>
          <CleaningLocation disabled={sending} invalid={invalidField === 'location'} />
        </>
      ) : service ? (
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
          Light model (optional)
          <select
            disabled={sending}
            value={selectedProduct}
            onChange={(event) => setSelectedProduct(event.target.value)}
          >
            <option value="">Help me choose a light</option>
            {products.map((item) => (
              <option key={item.slug}>{item.name}</option>
            ))}
          </select>
        </label>
      ) : null}

      <label>
        Message (optional)
        <textarea
          disabled={sending}
          name="message"
          maxLength={4800}
          rows={2}
          placeholder={
            cleaning
              ? 'Panel count, changes in output or preferred visit date.'
              : service
                ? 'Monthly electricity use or bill amount, roof type and available space.'
                : 'How can we help?'
          }
        />
      </label>

      <details className={styles.extra}>
        <summary>
          Email and callback time (optional)
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <div className={styles.row}>
          <label>
            Email
            <input
              disabled={sending}
              name="email"
              maxLength={254}
              aria-invalid={invalidField === 'email' || undefined}
              aria-describedby={invalidField === 'email' ? 'contact-form-error' : undefined}
              type="email"
              autoComplete="email"
              placeholder="Email address"
            />
          </label>
          <label>
            Best time to call
            <select
              disabled={sending}
              value={callbackTime}
              onChange={(event) => setCallbackTime(event.target.value)}
            >
              {CALLBACK_TIMES.map((slot) => <option key={slot}>{slot}</option>)}
            </select>
          </label>
        </div>
      </details>

      <div className={styles.actions}>
        <button type="submit" disabled={sending}>
          {sending ? 'Sending request...' : action}{' '}
          <ArrowRight size={17} />
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={16} aria-hidden="true" /> WhatsApp
        </a>
      </div>

      <p id="contact-form-note">
        Solytes stores your details to respond to your enquiry.
      </p>

      {success ? (
        <output aria-live="polite" className="form-success-card">
          <CheckCircle2 size={18} aria-hidden="true" />
          <div>
            <strong>{success}</strong>
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp →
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

export function ContactSection({ landing = false }: { landing?: boolean }) {
  const Heading = landing ? 'h2' : 'h1';
  return (
    <section id="contact" className={`shell ${styles.section}`} aria-labelledby="contact-heading">
      <Image src="/solytes-contact-forest-v2.png" alt="" fill className={styles.forest} />
      <div className={styles.copy}>
        <span className="kicker">Contact Solytes</span>
        <Heading id="contact-heading">Talk to a solar expert</Heading>
        <p>Tell us what you need. We’ll get back to you within one working day.</p>
        <div className={styles.channels}>
          <a href="tel:+917561028248"><Phone size={17} aria-hidden="true" />+91 75610 28248</a>
          <a href="mailto:info@solytes.com"><Mail size={17} aria-hidden="true" />info@solytes.com</a>
        </div>
      </div>
      <ContactForm landing={landing} />
    </section>
  );
}
