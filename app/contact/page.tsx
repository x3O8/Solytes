import type { Metadata } from 'next';
import { Clock3, Mail, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Solytes about solar lighting, rooftop installation and panel cleaning.',
};

export default function ContactPage() {
  return (
    <main className="page-main contact-page">
      <section className="shell contact-layout">
        <div className="contact-copy">
          <span className="kicker">Contact Solytes</span>
          <h1>How can we help?</h1>
          <p>
            Tell us about your site and what you need. We can help with solar lighting, installation and panel cleaning.
          </p>
          <div className="contact-details">
            <div>
              <Mail />
              <span>
                <small>Email</small>
                <a href="mailto:info@solytes.com">info@solytes.com</a>
              </span>
            </div>
            <div>
              <Phone />
              <span>
                <small>Call us</small>
                <a href="tel:+917561028248">+91 7561028248</a>
              </span>
            </div>
            <div>
              <Clock3 />
              <span>
                <small>Response window</small>
                <strong>Within one working day</strong>
              </span>
            </div>
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
