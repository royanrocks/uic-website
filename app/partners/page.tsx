import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PartnersOverview from '@/components/PartnersOverview';

export const metadata: Metadata = {
  title: 'Technology Partners - Utrecht IT Consulting',
  description: 'Explore our technology partners and discover how we help implement their solutions to transform your business.',
};

export default function PartnersPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PartnersOverview />
      <Footer />
    </main>
  );
}

