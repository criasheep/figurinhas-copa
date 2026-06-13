import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import Gallery from '@/components/landing/Gallery';
import StickerForm from '@/components/form/StickerForm';
import Pricing from '@/components/landing/Pricing';
import FAQ from '@/components/landing/FAQ';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0e1a]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Gallery />
      <StickerForm />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
