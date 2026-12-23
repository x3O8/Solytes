import type { Metadata } from 'next';
import { SolarCalculator } from '@/components/solar-calculator';

export const metadata: Metadata = {
  title: 'Solar System Calculator',
  description:
    'Estimate the solar kilowatt capacity your home, business or project may require based on electricity bill, units, sunlight and shading.',
};

export default function CalculatorPage() {
  return (
    <main className="page-main">
      <SolarCalculator />
    </main>
  );
}
