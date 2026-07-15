import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCartStore } from '@/store/cartStore';
import { MousePointerClick } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const capsuleData = [
  {
    id: 1,
    title: 'Smoothens Skin',
    description: 'Natural fruit enzymes gently exfoliate and smooth your skin texture for a silky finish.',
    image: '/product-cream.png',
    productName: 'Cheesy Cream',
    price: 55,
    slug: 'lche-cheesy-cream',
    benefit: '24h Hydration',
  },
  {
    id: 2,
    title: 'Lightens Dark Parts',
    description: 'Advanced whitening formula targets dark spots and uneven skin tone for radiant clarity.',
    image: '/product-essence.png',
    productName: 'Fruit Essence',
    price: 58,
    slug: 'lche-fruit-essence',
    benefit: '3-Fold Whitening',
  },
  {
    id: 3,
    title: '3+ Flavours',
    description: 'Choose from our range of fruit-infused skincare, each with unique benefits and aromas.',
    image: '/product-scrub.png',
    productName: 'Orange Scrub',
    price: 45,
    slug: 'lche-orange-scrub',
    benefit: 'Natural Exfoliation',
  },
];

export default function CapsuleGridSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const addItem = useCartStore((s) => s.addItem);

  // 3D tilt effect on mouse move
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;

    gsap.to(card, {
      rotateX: -rotateX,
      rotateY: -rotateY,
      scale: 1.02,
      duration: 0.4,
      ease: 'power2.out',
    });

    // Move internal image up
    const img = card.querySelector('.card-image') as HTMLElement;
    if (img) {
      gsap.to(img, {
        y: -15,
        scale: 1.08,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  }, []);

  const handleMouseLeave = useCallback((index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    });

    const img = card.querySelector('.card-image') as HTMLElement;
    if (img) {
      gsap.to(img, {
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      });
    }
  }, []);

  // GSAP scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title entrance
      gsap.fromTo(
        '.capsule-title',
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

      // Cards entrance with stagger
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 100, opacity: 0, rotateX: 10 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = (item: typeof capsuleData[0]) => {
    addItem({
      id: item.id,
      productId: item.id,
      name: item.productName,
      price: item.price,
      image: item.image,
      slug: item.slug,
    });

    // Visual feedback
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full glass-heavy text-[#3E2723] text-sm font-medium z-[100] animate-float';
    toast.textContent = `${item.productName} added to cart!`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 px-4 lg:px-8"
      style={{
        background: 'linear-gradient(180deg, #FFE8E0 0%, #FFF5EE 50%, #FFE8E0 100%)',
      }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #FF8C69, transparent)' }}
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #FFDAB9, transparent)' }}
        />
      </div>

      {/* Section title */}
      <div className="capsule-title text-center mb-16 lg:mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-[#8D6E63] block mb-3">
          Our Collection
        </span>
        <h2
          className="text-4xl lg:text-5xl font-bold"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
        >
          Discover <span className="text-gradient">Radiance</span>
        </h2>
      </div>

      {/* Capsule cards grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 perspective-container">
        {capsuleData.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => { cardsRef.current[index] = el; }}
            onMouseMove={(e) => handleMouseMove(e, index)}
            onMouseLeave={() => handleMouseLeave(index)}
            className="relative group cursor-pointer"
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1000px',
            }}
          >
            <div className="relative rounded-[40px] p-6 lg:p-8 h-full min-h-[420px] flex flex-col glass-heavy overflow-hidden transition-shadow duration-500 group-hover:shadow-2xl">
              {/* Glass shine effect */}
              <div
                className="absolute inset-0 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)',
                }}
              />

              {/* Card header */}
              <div className="relative z-10 mb-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#FF8C69]/10 text-[#FF8C69] mb-3">
                  {item.benefit}
                </span>
                <h3
                  className="text-xl lg:text-2xl font-bold mb-2"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text)' }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[#8D6E63] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Product image */}
              <div className="relative flex-1 flex items-center justify-center my-4">
                <div
                  className="absolute w-48 h-48 rounded-full opacity-20"
                  style={{
                    background: 'radial-gradient(circle, #FF8C69, transparent)',
                    filter: 'blur(30px)',
                  }}
                />
                <img
                  src={item.image}
                  alt={item.productName}
                  className="card-image relative w-[160px] h-[160px] lg:w-[180px] lg:h-[180px] object-contain transition-transform duration-500"
                  style={{
                    filter: 'drop-shadow(0 10px 20px rgba(255,140,105,0.3))',
                  }}
                />
              </div>

              {/* Card footer */}
              <div className="relative z-10 flex items-center justify-between mt-auto">
                <div>
                  <p className="text-sm font-semibold text-[#3E2723]">{item.productName}</p>
                  <p className="text-lg font-bold text-[#FF8C69]">${item.price}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(item);
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF8C69] text-white text-sm font-medium hover:bg-[#FF6B35] transition-colors duration-300 hover:scale-105 active:scale-95"
                >
                  <MousePointerClick className="w-4 h-4" />
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
