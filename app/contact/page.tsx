import type { Metadata } from 'next';
import { ContactSection } from '@/components/contact-form';
import styles from '@/components/contact-form.module.css';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Solytes about solar lighting, rooftop installation and panel cleaning.',
};

export default function ContactPage() {
  return (
    <main className={`page-main ${styles.page}`}>
      <ContactSection />
    </main>
  );
}
