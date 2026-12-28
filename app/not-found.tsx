import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import Link from '@/components/site-link';
import { SolarEclipse } from '@/components/solar-eclipse';
import styles from './not-found.module.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className={styles.page}>
      <SolarEclipse />
      <h1><span className="sr-only">404 · </span>Page not found</h1>
      <Link className={styles.return} href="/">
        Back to home <ArrowUpRight aria-hidden="true" size={18} />
      </Link>
    </main>
  );
}
