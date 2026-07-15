import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '@/sections/HeroSection';
import CapsuleGridSection from '@/sections/CapsuleGridSection';
import FeatureShowcaseSection from '@/sections/FeatureShowcaseSection';
import ProductLineupSection from '@/sections/ProductLineupSection';
import FooterSection from '@/sections/FooterSection';
import CartDrawer from '@/components/CartDrawer';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // Configure ScrollTrigger defaults
    ScrollTrigger.defaults({
      markers: false,
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <main className="relative w-full overflow-x-hidden" style={{ background: 'var(--color-background)' }}>
      <HeroSection />
      <CapsuleGridSection />
      <FeatureShowcaseSection />
      <ProductLineupSection />
      <FooterSection />
      <CartDrawer />
    </main>
  );
}
