import type { Metadata } from 'next';
import { SolarService } from '@/components/solar-service';

export const metadata: Metadata = {
  title: 'Solar panel cleaning and maintenance in Kerala',
  description: 'Request a solar panel cleaning or maintenance visit. Share your location and system details so Solytes can confirm availability and pricing.',
};

export default function CleaningPage() {
  return <SolarService service="cleaning" />;
}
