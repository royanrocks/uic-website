import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PartnerDetail from '@/components/PartnerDetail';
import { getPartnerBySlug, partners } from '@/data/partners';

export async function generateStaticParams() {
  return partners.map((partner) => ({
    slug: partner.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const partner = getPartnerBySlug(params.slug);
  
  if (!partner) {
    return {
      title: 'Partner Not Found - Utrecht IT Consulting',
    };
  }

  return {
    title: `${partner.name} - Technology Partner | Utrecht IT Consulting`,
    description: partner.description,
  };
}

export default function PartnerPage({ params }: { params: { slug: string } }) {
  const partner = getPartnerBySlug(params.slug);

  if (!partner) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <PartnerDetail partner={partner} />
      <Footer />
    </main>
  );
}

