import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const bg = bgRef.current;
    const fog = fogRef.current;

    if (!section || !headline || !subheadline || !cta || !bg || !fog) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo(bg, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.9 }
      )
      .fromTo(fog, 
        { opacity: 0 }, 
        { opacity: 0.35, duration: 1.2 }, 
        0
      );

      // Split headline into words for staggered animation
      const words = headline.querySelectorAll('.word');
      tl.fromTo(words, 
        { y: 24, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 
        0.3
      );

      tl.fromTo(subheadline, 
        { y: 14, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6 }, 
        0.8
      );

      tl.fromTo(cta, 
        { y: 14, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6 }, 
        1
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible when scrolling back
            gsap.set([headline, subheadline, cta], { x: 0, opacity: 1 });
            gsap.set(bg, { scale: 1, x: 0 });
            gsap.set(fog, { opacity: 0.35 });
          }
        }
      });

      // ENTRANCE (0-30%): Hold position (auto-play handled entrance)
      // SETTLE (30-70%): Static
      // EXIT (70-100%): Elements exit
      
      scrollTl.fromTo([headline, subheadline, cta], 
        { x: 0, opacity: 1 },
        { x: '-40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(bg, 
        { scale: 1, x: 0 },
        { scale: 1.06, x: '-6vw', ease: 'none' },
        0.7
      );

      scrollTl.fromTo(fog, 
        { opacity: 0.35 },
        { opacity: 0.55, ease: 'none' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="noir-section-pinned bg-[#0B0B0D] z-10"
    >
      {/* Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-[1]"
      >
        <img 
          src="/hero_street_bg.jpg" 
          alt="Rain-slicked streets"
          className="w-full h-full object-cover grayscale-img"
        />
      </div>

      {/* Fog Layer */}
      <div 
        ref={fogRef}
        className="absolute inset-0 z-[2] bg-gradient-to-t from-black/60 via-transparent to-black/40"
      />

      {/* Rain Animation */}
      <div className="rain-animation z-[3]" />

      {/* Content */}
      <div className="absolute inset-0 z-[5] flex flex-col items-center justify-center">
        <div className="text-center max-w-[78vw]">
          <div ref={headlineRef} className="mb-6">
            <h1 className="font-heading text-[clamp(44px,6vw,84px)] text-[#F2F2F0] leading-tight">
              <span className="word inline-block">ТИХАЯ</span>{' '}
              <span className="word inline-block">ЭПИДЕМИЯ</span>
            </h1>
          </div>

          <p 
            ref={subheadlineRef}
            className="font-body text-lg md:text-xl text-[#A6A6AA] mb-8 max-w-2xl mx-auto"
          >
            Город затаил дыхание. Один детектив идёт по следу.
          </p>

          <div ref={ctaRef} className="flex flex-col items-center">
            <span className="font-mono text-sm text-[#C9A86A] tracking-widest uppercase mb-2">
              Прокрутите, чтобы начать
            </span>
            <div className="w-[72px] h-[2px] bg-[#C9A86A]" />
            <ChevronDown className="w-6 h-6 text-[#C9A86A] mt-4 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
