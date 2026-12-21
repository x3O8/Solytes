import type { Metadata } from 'next';
import { SolarService } from '@/components/solar-service';

export const metadata: Metadata = {
  title: 'Home solar installation & EPC in Kerala',
  description: 'Plan a rooftop solar system for your home. Estimate capacity and request a site assessment with Solytes.',
};

export default function InstallationPage() {
  return <SolarService service="installation" />;
}
