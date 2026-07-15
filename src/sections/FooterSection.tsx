import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Twitter, Facebook, Mail, MapPin, Phone, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FF8C69 0%, #3E2723 100%)',
      }}
    >
      {/* Decorative wave */}
      <div className="absolute top-0 left-0 right-0 h-24 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-24"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="rgba(255, 140, 105, 0.3)"
            opacity="0.5"
          />
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            fill="#FF8C69"
            opacity="1"
          />
        </svg>
      </div>

      <div ref={contentRef} className="relative pt-32 pb-12 px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Main CTA */}
          <div className="text-center mb-16">
            <h2
              className="text-4xl lg:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Begin Your Journey
            </h2>
            <p className="text-white/70 text-lg max-w-lg mx-auto mb-8">
              Experience the natural beauty of fruit-infused skincare. Your skin deserves the best.
            </p>
            <button className="px-10 py-4 rounded-full bg-white text-[#FF8C69] font-semibold text-lg hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl">
              Shop Now
            </button>
          </div>

          {/* Footer grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 py-12 border-t border-white/20">
            {/* Brand */}
            <div>
              <h3
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                LCHE
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Natural fruit-infused skincare for radiant, healthy skin. Made with love and the finest ingredients.
              </p>
              <div className="flex gap-4">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'Products', 'About Us', 'Contact', 'FAQ'].map((link) => (
                  <li key={link}>
                    <button className="text-white/60 hover:text-white transition-colors duration-300 text-sm">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-white font-semibold mb-4">Products</h4>
              <ul className="space-y-3">
                {['Creams', 'Essences', 'Scrubs', 'Toners', 'Serums'].map((link) => (
                  <li key={link}>
                    <button className="text-white/60 hover:text-white transition-colors duration-300 text-sm">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-white/60 text-sm">
                  <Mail className="w-4 h-4 text-[#FFDAB9]" />
                  hello@lchefruity.com
                </li>
                <li className="flex items-center gap-3 text-white/60 text-sm">
                  <Phone className="w-4 h-4 text-[#FFDAB9]" />
                  +1 (555) 123-4567
                </li>
                <li className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin className="w-4 h-4 text-[#FFDAB9] flex-shrink-0 mt-0.5" />
                  123 Beauty Lane, Skincare City, CA 90210
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-[#FF8C69] fill-[#FF8C69]" /> by LCHE Fruity Team
            </p>
            <p className="text-white/50 text-sm">
              &copy; 2025 LCHE Fruity. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
