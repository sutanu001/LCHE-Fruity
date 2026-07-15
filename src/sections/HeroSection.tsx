import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

gsap.registerPlugin(ScrollTrigger);

const tabs = [
  { id: 'cream', label: 'cream' },
  { id: 'essence', label: 'essence' },
  { id: 'scrub', label: 'scrub' },
  { id: 'toner', label: 'toner' },
];

const tabImages: Record<string, string> = {
  cream: '/product-cream.png',
  essence: '/product-essence.png',
  scrub: '/hero-jar.png',
  toner: '/product-toner.png',
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lRef = useRef<HTMLDivElement>(null);
  const cheRef = useRef<HTMLDivElement>(null);
  const fruityRef = useRef<HTMLDivElement>(null);
  const jarRef = useRef<HTMLDivElement>(null);
  const jarLidRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const toggleCart = useCartStore((s) => s.toggleCart);
  const totalItems = useCartStore((s) => s.getTotalItems());
  
  const [activeTab, setActiveTab] = useState('scrub');
  const [currentImage, setCurrentImage] = useState(tabImages['scrub']);
  const rafRef = useRef<number>(0);

  // Mouse parallax effect for 3D feel
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    mouseRef.current = {
      x: (clientX - centerX) / centerX,
      y: (clientY - centerY) / centerY,
    };
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // Animation loop for mouse-reactive 3D
  useEffect(() => {
    const animate = () => {
      const { x, y } = mouseRef.current;
      
      if (jarRef.current) {
        gsap.to(jarRef.current, {
          rotateY: x * 15,
          rotateX: -y * 10,
          x: x * 8,
          y: y * 5,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
      
      if (jarLidRef.current) {
        gsap.to(jarLidRef.current, {
          rotateY: x * 20,
          rotateX: -y * 12,
          x: x * 12,
          y: y * 8 - 2,
          duration: 1,
          ease: 'power2.out',
        });
      }

      if (lRef.current) {
        gsap.to(lRef.current, {
          x: x * -15,
          y: y * -8,
          duration: 1.2,
          ease: 'power2.out',
        });
      }

      if (cheRef.current) {
        gsap.to(cheRef.current, {
          x: x * 15,
          y: y * -8,
          duration: 1.2,
          ease: 'power2.out',
        });
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // GSAP entrance animations
  useEffect(() => {
    let tl: any = null;

    const ctx = gsap.context(() => {
      tl = gsap.timeline({ delay: 0.3 });

      // Entrance animations
      tl.fromTo(
        lRef.current,
        { x: -200, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
        .fromTo(
          cheRef.current,
          { x: 200, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.7'
        )
        .fromTo(
          fruityRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
          '-=0.4'
        )
        .fromTo(
          jarRef.current,
          { scale: 0.5, opacity: 0, y: 50 },
          { scale: 1, opacity: 1, y: 0, duration: 1, ease: 'elastic.out(1, 0.5)' },
          '-=0.3'
        )
        .fromTo(
          jarLidRef.current,
          { y: -80, opacity: 0, rotateZ: -15 },
          { y: 0, opacity: 1, rotateZ: 0, duration: 0.8, ease: 'bounce.out' },
          '-=0.6'
        )
        .fromTo(
          pillsRef.current?.children ? Array.from(pillsRef.current.children) : [],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          metaRef.current,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.3'
        );

      // ScrollTrigger exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
        },
      });

      scrollTl
        .fromTo(lRef.current, { y: 0, opacity: 1 }, { y: -100, opacity: 0, duration: 0.3, immediateRender: false }, 0.7)
        .fromTo(cheRef.current, { y: 0, opacity: 1 }, { y: -100, opacity: 0, duration: 0.3, immediateRender: false }, 0.7)
        .fromTo(fruityRef.current, { y: 0, opacity: 1 }, { y: -80, opacity: 0, duration: 0.25, immediateRender: false }, 0.72)
        .fromTo(jarRef.current, { y: 0, opacity: 1, scale: 1 }, { y: -150, opacity: 0, scale: 0.8, duration: 0.3, immediateRender: false }, 0.7)
        .fromTo(jarLidRef.current, { y: 0, opacity: 1 }, { y: -200, opacity: 0, duration: 0.25, immediateRender: false }, 0.72)
        .fromTo(pillsRef.current, { y: 0, opacity: 1 }, { y: 50, opacity: 0, duration: 0.2, immediateRender: false }, 0.75)
        .fromTo(metaRef.current, { x: 0, opacity: 1 }, { x: -50, opacity: 0, duration: 0.2, immediateRender: false }, 0.75);
    }, sectionRef);

    const handleScroll = () => {
      if (tl && tl.isActive() && window.scrollY > 50) {
        tl.progress(1);
        window.removeEventListener('scroll', handleScroll);
      }
    };

    if (tl) {
      tl.eventCallback("onComplete", () => {
        window.removeEventListener('scroll', handleScroll);
      });

      if (window.scrollY > 50) {
        tl.progress(1);
      } else {
        window.addEventListener('scroll', handleScroll, { passive: true });
      }
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      ctx.revert();
    };
  }, []);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    // Animate image transition
    if (jarRef.current) {
      gsap.to(jarRef.current, {
        scale: 0.8,
        opacity: 0.5,
        duration: 0.2,
        onComplete: () => {
          setCurrentImage(tabImages[tabId]);
          gsap.to(jarRef.current, {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: 'back.out(1.7)',
          });
        },
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFF5EE 0%, #FFE8E0 100%)' }}
    >
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
              background: `rgba(255, 140, 105, ${0.15 + Math.random() * 0.25})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Header bar */}
      <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 py-5">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}>
            LCHE
          </span>
          <span className="text-xs uppercase tracking-widest text-[#8D6E63]">Fruity</span>
        </div>
        <button
          onClick={toggleCart}
          className="relative p-2 rounded-full glass hover:scale-105 transition-transform duration-300"
        >
          <ShoppingCart className="w-5 h-5 text-[#3E2723]" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FF8C69] text-white text-xs flex items-center justify-center font-semibold">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Main content */}
      <div
        ref={containerRef}
        className="relative w-full min-h-screen perspective-container flex items-center justify-center"
      >
        {/* Split Typography - L */}
        <div
          ref={lRef}
          className="absolute left-[5%] lg:left-[10%] top-1/2 -translate-y-1/2 pointer-events-none select-none z-[1]"
        >
          <span
            className="text-[25vw] lg:text-[20vw] font-black leading-none tracking-tighter text-gradient"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            L
          </span>
        </div>

        {/* Split Typography - Che */}
        <div
          ref={cheRef}
          className="absolute right-[5%] lg:right-[10%] top-1/2 -translate-y-1/2 pointer-events-none select-none z-[1]"
        >
          <span
            className="text-[18vw] lg:text-[15vw] font-black leading-none tracking-tighter text-gradient"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            che
          </span>
        </div>

        {/* Fruity subtext */}
        <div
          ref={fruityRef}
          className="absolute left-[28%] lg:left-[32%] top-[35%] pointer-events-none select-none z-[2]"
        >
          <span
            className="text-[6vw] lg:text-[4vw] font-semibold italic tracking-wide"
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-primary)',
              textShadow: '2px 2px 20px rgba(255,140,105,0.3)',
            }}
          >
            Fruity
          </span>
        </div>

        {/* Central 3D Product Jar */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Jar lid - separate for 3D effect */}
          <div
            ref={jarLidRef}
            className="relative w-[200px] h-[80px] lg:w-[260px] lg:h-[100px] -mb-4 z-20"
            style={{
              transformStyle: 'preserve-3d',
              transform: 'translateZ(30px)',
            }}
          >
            <img
              src={currentImage}
              alt="Product lid"
              className="w-full h-full object-contain object-top"
              style={{
                filter: 'drop-shadow(0 8px 20px rgba(255,140,105,0.3))',
              }}
            />
          </div>

          {/* Main jar body */}
          <div
            ref={jarRef}
            className="relative w-[240px] h-[240px] lg:w-[320px] lg:h-[320px]"
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            <img
              src={currentImage}
              alt="LCHE Product"
              className="w-full h-full object-contain"
              style={{
                filter: 'drop-shadow(0 20px 40px rgba(255,140,105,0.4))',
              }}
            />
          </div>
        </div>

        {/* Metadata text */}
        <div
          ref={metaRef}
          className="absolute left-[5%] lg:left-[8%] top-[60%] z-[5]"
        >
          <div className="flex flex-col gap-1">
            <span
              className="text-4xl lg:text-5xl font-bold"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }}
            >
              3+
            </span>
            <span className="text-sm uppercase tracking-wider text-[#8D6E63]">
              Flavours
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Pills */}
      <div
        ref={pillsRef}
        className="absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`
              px-6 py-3 rounded-full text-sm font-medium capitalize
              transition-all duration-300 ease-out
              ${
                activeTab === tab.id
                  ? 'glass-heavy text-[#3E2723] scale-105 shadow-lg'
                  : 'glass text-[#8D6E63] hover:glass-heavy hover:text-[#3E2723] hover:scale-105'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Side promotional text */}
      <div className="absolute right-[3%] top-[40%] hidden lg:flex flex-col items-center gap-4 z-[5]">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#FF8C69] to-transparent opacity-50" />
        <span
          className="text-xs uppercase tracking-[0.3em] text-[#8D6E63]"
          style={{ writingMode: 'vertical-rl' }}
        >
          Natural Beauty
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#FF8C69] to-transparent opacity-50" />
      </div>
    </section>
  );
}
