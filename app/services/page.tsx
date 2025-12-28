import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServicesOverview from '@/components/ServicesOverview';

export const metadata: Metadata = {
  title: 'Our Services - Utrecht IT Consulting',
  description: 'Explore our comprehensive IT services including hyperautomation, data integration, BPM, data engineering, business consulting, and custom development.',
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <ServicesOverview />
      <Footer />
    </main>
  );
}

