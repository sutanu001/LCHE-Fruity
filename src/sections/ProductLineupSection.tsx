import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCartStore } from '@/store/cartStore';
import { ArrowRight, ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1,
    number: '01',
    name: 'Cheesy Scrub',
    description: 'Luxury orange body scrub with natural fruit extracts. Gently exfoliates while nourishing your skin.',
    price: 45,
    image: '/product-scrub.png',
    slug: 'lche-orange-scrub',
    volume: '200ml',
  },
  {
    id: 2,
    number: '02',
    name: 'Cheesy Cream',
    description: 'Ultra-hydrating cream that melts into your skin. 24-hour moisture lock with fruit enzymes.',
    price: 55,
    image: '/product-cream.png',
    slug: 'lche-cheesy-cream',
    volume: '100ml',
  },
  {
    id: 3,
    number: '03',
    name: 'Fruit Essence',
    description: '3-fold whitening essence with deep penetration for visible radiance and clarity.',
    price: 58,
    image: '/product-essence.png',
    slug: 'lche-fruit-essence',
    volume: '50ml',
  },
  {
    id: 4,
    number: '04',
    name: 'Glow Toner',
    description: 'pH-balancing toner with citrus extracts for a refreshing, natural glow.',
    price: 38,
    image: '/product-toner.png',
    slug: 'lche-glow-toner',
    volume: '200ml',
  },
  {
    id: 5,
    number: '05',
    name: 'Golden Scrub',
    description: 'Premium golden body scrub with 24k gold particles for luxurious exfoliation.',
    price: 78,
    image: '/hero-jar.png',
    slug: 'lche-golden-scrub',
    volume: '200ml',
  },
  {
    id: 6,
    number: '06',
    name: 'THEOBROMA Serum',
    description: 'Advanced Vitamin B3 serum with Recell Whitening technology.',
    price: 65,
    image: '/theobroma-bottle.png',
    slug: 'theobroma-vitamin-b3-serum',
    volume: '50ml',
  },
];

export default function ProductLineupSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title entrance
      gsap.fromTo(
        titleRef.current,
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

      // Horizontal scroll with pinned section
      if (cardsContainerRef.current && containerRef.current) {
        const cards = cardsContainerRef.current;
        const scrollWidth = cards.scrollWidth - window.innerWidth + 100;

        gsap.to(cards, {
          x: -scrollWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${scrollWidth * 1.5}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        // Individual card animations
        const cardElements = cards.querySelectorAll('.product-card');
        cardElements.forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 50, opacity: 0, rotateY: 15 },
            {
              y: 0,
              opacity: 1,
              rotateY: 0,
              duration: 0.6,
              delay: i * 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 60%',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug,
      volume: product.volume,
    });

    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full glass-heavy text-[#3E2723] text-sm font-medium z-[100] animate-float';
    toast.textContent = `${product.name} added to cart!`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFF5EE 0%, #FFDAB9 50%, #FF8C69 100%)',
      }}
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, #FF8C69, transparent)' }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #FFF5EE, transparent)' }}
        />
      </div>

      {/* Section header */}
      <div
        ref={titleRef}
        className="absolute top-12 lg:top-16 left-0 right-0 z-20 px-8 lg:px-16"
      >
        <div className="flex items-end justify-between max-w-7xl mx-auto">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-white/70 block mb-2">
              Complete Collection
            </span>
            <h2
              className="text-4xl lg:text-6xl font-bold text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              our products
            </h2>
          </div>
          <button className="hidden lg:flex items-center gap-2 px-6 py-3 rounded-full glass-heavy text-white hover:bg-white/30 transition-all duration-300 group">
            View All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Horizontal scrolling cards container */}
      <div
        ref={containerRef}
        className="relative h-screen flex items-center pt-24"
      >
        <div
          ref={cardsContainerRef}
          className="flex gap-6 lg:gap-8 pl-8 lg:pl-16 pr-[50vw]"
          style={{ width: 'max-content' }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card relative flex-shrink-0 w-[300px] lg:w-[380px]"
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px',
              }}
            >
              <div className="relative rounded-[32px] glass-heavy p-6 lg:p-8 h-[480px] lg:h-[520px] flex flex-col overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
                {/* Card number */}
                <span
                  className="absolute top-4 right-4 text-6xl lg:text-7xl font-bold text-white/20"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {product.number}
                </span>

                {/* Product image */}
                <div className="relative flex-1 flex items-center justify-center my-4">
                  <div
                    className="absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full opacity-30"
                    style={{
                      background: 'radial-gradient(circle, #FF8C69, transparent)',
                      filter: 'blur(30px)',
                    }}
                  />
                  <img
                    src={product.image}
                    alt={product.name}
                    className="relative w-[180px] h-[200px] lg:w-[220px] lg:h-[240px] object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-4"
                    style={{
                      filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.2))',
                    }}
                  />
                </div>

                {/* Product info */}
                <div className="relative z-10 mt-auto">
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className="text-xl lg:text-2xl font-bold text-[#3E2723]"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {product.name}
                    </h3>
                    <span className="text-xs text-[#8D6E63] bg-white/50 px-2 py-1 rounded-full">
                      {product.volume}
                    </span>
                  </div>
                  <p className="text-sm text-[#8D6E63] mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#FF8C69]">
                      ${product.price}
                    </span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF8C69] text-white text-sm font-medium hover:bg-[#FF6B35] transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
