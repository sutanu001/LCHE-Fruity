import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCartStore } from '@/store/cartStore';
import { Sparkles, Droplets, Shield, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const floatingTags = [
  { id: 1, label: '50ml', icon: Droplets, x: '-25%', y: '15%', delay: 0 },
  { id: 2, label: '3 fold', icon: Sparkles, x: '30%', y: '10%', delay: 0.2 },
  { id: 3, label: 'Recell Whitening', icon: Shield, x: '-30%', y: '55%', delay: 0.4 },
  { id: 4, label: 'Naturally Beautiful', icon: Star, x: '25%', y: '60%', delay: 0.6 },
];

export default function FeatureShowcaseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<(HTMLDivElement | null)[]>([]);
  const textureRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const addItem = useCartStore((s) => s.addItem);

  // Mouse parallax for floating tags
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

  // Animation loop for floating tags
  useEffect(() => {
    const animate = () => {
      const { x, y } = mouseRef.current;

      tagsRef.current.forEach((tag, i) => {
        if (!tag) return;
        const depth = 1 + i * 0.3;
        gsap.to(tag, {
          x: x * 20 * depth,
          y: y * 15 * depth,
          duration: 1,
          ease: 'power2.out',
        });
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // GSAP scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the section
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.5,
        },
      });

      // Title entrance
      scrollTl.fromTo(
        titleRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' },
        0
      );

      // Bottle scale and rotate on Y-axis
      scrollTl.fromTo(
        bottleRef.current,
        { scale: 0.7, opacity: 0, rotateY: -30 },
        { scale: 1, opacity: 1, rotateY: 0, duration: 0.25, ease: 'power2.out' },
        0.05
      );

      // Floating tags entrance
      tagsRef.current.forEach((tag, i) => {
        if (!tag) return;
        scrollTl.fromTo(
          tag,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.1, delay: floatingTags[i].delay * 0.5, ease: 'back.out(1.7)' },
          0.15
        );
      });

      // Texture swatch entrance
      scrollTl.fromTo(
        textureRef.current,
        { x: -100, opacity: 0, scale: 0.8 },
        { x: 0, opacity: 1, scale: 1, duration: 0.15, ease: 'power2.out' },
        0.2
      );

      // Settle phase - bottle gently rotates with scroll
      scrollTl.to(
        bottleRef.current,
        { rotateY: 10, duration: 0.4, ease: 'none' },
        0.3
      );

      // Exit phase
      scrollTl.to(
        bottleRef.current,
        { y: -200, opacity: 0, scale: 0.8, duration: 0.15, ease: 'power2.in' },
        0.85
      );

      scrollTl.to(
        titleRef.current,
        { y: -100, opacity: 0, duration: 0.1 },
        0.85
      );

      tagsRef.current.forEach((tag, i) => {
        if (!tag) return;
        scrollTl.to(
          tag,
          { y: -150 - i * 20, opacity: 0, duration: 0.1 },
          0.88
        );
      });

      scrollTl.to(
        textureRef.current,
        { x: -100, opacity: 0, duration: 0.1 },
        0.88
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = () => {
    addItem({
      id: 2,
      productId: 2,
      name: 'THEOBROMA Vitamin B3 Serum',
      price: 65,
      image: '/theobroma-bottle.png',
      slug: 'theobroma-vitamin-b3-serum',
      volume: '50ml',
    });

    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full glass-heavy text-[#3E2723] text-sm font-medium z-[100] animate-float';
    toast.textContent = 'THEOBROMA Serum added to cart!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center"
      style={{
        background: 'linear-gradient(180deg, #FFE8E0 0%, #FFF0E8 40%, #FFE8E0 100%)',
      }}
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #FF8C69, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Texture swatch - bottom left */}
      <div
        ref={textureRef}
        className="absolute left-8 lg:left-16 bottom-16 lg:bottom-24 z-10"
      >
        <div className="relative">
          <div
            className="w-32 h-32 lg:w-48 lg:h-48 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, #FF8C69, #FFDAB9, #FF6B35, #FFA07A, #FF8C69)',
              filter: 'blur(2px)',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-xs lg:text-sm font-medium drop-shadow-lg">Texture</span>
          </div>
        </div>
      </div>

      {/* Main content container */}
      <div className="relative w-full max-w-7xl mx-auto px-4 lg:px-8 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
        {/* Left - Title text */}
        <div ref={titleRef} className="relative z-10 text-center lg:text-left lg:w-1/3">
          <span className="text-xs uppercase tracking-[0.3em] text-[#8D6E63] block mb-4">
            Premium Collection
          </span>
          <h2
            className="text-4xl lg:text-6xl font-bold mb-2"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
          >
            THEOBROM<span className="text-gradient">a</span>
          </h2>
          <p className="text-xl lg:text-2xl text-[#FF8C69] font-medium mb-6">
            Vitamin B3
          </p>
          <p className="text-sm lg:text-base text-[#8D6E63] leading-relaxed max-w-sm mb-8">
            Advanced skincare formula with Theobroma cacao extract and Vitamin B3.
            Experience the 3-fold whitening action for naturally beautiful skin.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <button
              onClick={handleAddToCart}
              className="px-8 py-3 rounded-full bg-[#FF8C69] text-white font-medium hover:bg-[#FF6B35] transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-[#FF8C69]/30"
            >
              Add to Cart — $65
            </button>
            <button className="px-8 py-3 rounded-full glass-heavy text-[#3E2723] font-medium hover:glass transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Center - 3D Bottle with floating tags */}
        <div className="relative lg:w-1/3 flex items-center justify-center perspective-container">
          {/* Floating tags around bottle */}
          {floatingTags.map((tag, index) => {
            const Icon = tag.icon;
            return (
              <div
                key={tag.id}
                ref={(el) => { tagsRef.current[index] = el; }}
                className="absolute z-20"
                style={{
                  left: `calc(50% + ${tag.x})`,
                  top: `calc(50% + ${tag.y})`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="glass-heavy px-3 py-2 lg:px-4 lg:py-2 rounded-full flex items-center gap-2 shadow-lg animate-float-slow" style={{ animationDelay: `${tag.delay}s` }}>
                  <Icon className="w-3 h-3 lg:w-4 lg:h-4 text-[#FF8C69]" />
                  <span className="text-xs lg:text-sm font-medium text-[#3E2723] whitespace-nowrap">{tag.label}</span>
                </div>
              </div>
            );
          })}

          {/* Main bottle */}
          <div
            ref={bottleRef}
            className="relative w-[280px] h-[400px] lg:w-[350px] lg:h-[500px] z-10"
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            <img
              src="/theobroma-bottle.png"
              alt="THEOBROMA Vitamin B3 Serum"
              className="w-full h-full object-contain"
              style={{
                filter: 'drop-shadow(0 30px 60px rgba(255,140,105,0.4))',
              }}
            />
          </div>
        </div>

        {/* Right - Benefits list */}
        <div className="hidden lg:block lg:w-1/3 relative z-10">
          <div className="space-y-6">
            {[
              { label: 'Recell Whitening', desc: 'Advanced cell renewal technology' },
              { label: '3-Fold Action', desc: 'Triple layer penetration system' },
              { label: 'Natural Extracts', desc: 'Pure Theobroma cacao blend' },
              { label: '50ml Premium', desc: 'Concentrated formula' },
            ].map((benefit, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-2xl glass hover:glass-heavy transition-all duration-300 hover:translate-x-2 cursor-default"
              >
                <div className="w-8 h-8 rounded-full bg-[#FF8C69]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Sparkles className="w-4 h-4 text-[#FF8C69]" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#3E2723] text-sm">{benefit.label}</h4>
                  <p className="text-xs text-[#8D6E63]">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
