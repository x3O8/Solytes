import { FooterNewsletter } from '@/components/footer-newsletter';
import type { Metadata } from 'next';
import { Bodoni_Moda, Manrope, Roboto, Space_Grotesk } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SiteReveal } from '@/components/site-reveal';
import { WhatsAppFab } from '@/components/whatsapp-fab';
import './globals.css';

const manrope = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
});

const bodoniModa = Bodoni_Moda({
  variable: '--font-display',
  subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-logo-family',
  subsets: ['latin'],
});

const roboto = Roboto({
  variable: '--font-hero',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.solytes.com'),
  title: {
    default: 'Solytes | Solar lighting, installation and panel cleaning',
    template: '%s | Solytes',
  },
  description:
    'Shop solar lights, plan a home rooftop solar installation or request solar panel cleaning in Kerala.',
  keywords: [
    'solar lights',
    'solar street lights',
    'solar garden lights',
    'solar EPC',
    'rooftop solar',
    'solar panel cleaning',
  ],
  icons: {
    icon: '/solytes-y-favicon-v2.png',
    shortcut: '/solytes-y-favicon-v2.png',
    apple: '/solytes-y-favicon-v2.png',
  },
  openGraph: {
    title: 'Solytes | Solar lighting, installation and panel cleaning',
    description:
      'Solar lights, rooftop EPC and solar panel cleaning in Kerala.',
    images: ['/solytes-field-home-day-v3.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/solytes-field-home-day-v3.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${bodoniModa.variable} ${spaceGrotesk.variable} ${roboto.variable} antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <FooterNewsletter />
        <SiteFooter />
        <WhatsAppFab />
        <SiteReveal />
        <SpeedInsights />
      </body>
    </html>
  );
}
