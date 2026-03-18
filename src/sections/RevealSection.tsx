import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGame } from '@/context/GameContext';
import { Activity, Users, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function RevealSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  
  const { evidenceCount, health } = useGame();

  const stats = [
    {
      icon: Activity,
      value: '1.3M+',
      label: 'Новых заражений в год (в мире)',
    },
    {
      icon: Users,
      value: '~9.4M',
      label: 'Живут с ВИЧ, не зная об этом',
    },
    {
      icon: Shield,
      value: 'U=U',
      label: 'Неопределяемый = Непередаваемый',
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const headline = headlineRef.current;
    const statsEl = statsRef.current;
    const paragraph = paragraphRef.current;

    if (!section || !image || !headline || !statsEl || !paragraph) return;

    const ctx = gsap.context(() => {
      // Image parallax
      gsap.fromTo(image, 
        { y: '-4vh' },
        {
          y: '4vh',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );

      // Headline
      gsap.fromTo(headline, 
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: headline,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

      // Stats
      const statItems = statsEl.querySelectorAll('.stat-item');
      statItems.forEach((item, index) => {
        gsap.fromTo(item, 
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            scrollTrigger: {
              trigger: item,
              start: `top ${85 - index * 8}%`,
              end: `top ${60 - index * 8}%`,
              scrub: true,
            }
          }
        );
      });

      // Paragraph
      gsap.fromTo(paragraph, 
        { opacity: 0, letterSpacing: '0.01em' },
        {
          opacity: 1,
          letterSpacing: '0',
          scrollTrigger: {
            trigger: paragraph,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const getOutcomeMessage = () => {
    if (health <= 0) {
      return "Дело зашло в тупик. Но настоящая эпидемия продолжается. Каждый день люди избегают тестирования из-за стигмы. Каждый день жизни уходят в тишину.";
    }
    if (evidenceCount >= 4) {
      return "Вы раскрыли правду. Тихая эпидемия — это не только вирус. Это стигма, которая не позволяет людям обратиться за помощью. Знание — первый шаг к переменам.";
    }
    if (evidenceCount >= 2) {
      return "Вы нашли несколько фрагментов головоломки. Но ещё многое предстоит открыть. Правда о ВИЧ часто скрыта — страхом, стыдом, молчанием.";
    }
    return "След было трудно отследить. Но реальность ясна: ВИЧ затрагивает миллионы, и стигма по-прежнему остаётся главным барьером для лечения.";
  };

  return (
    <section 
      ref={sectionRef}
      className="noir-section bg-[#0B0B0D] z-[60]"
    >
      {/* Top Image */}
      <div className="relative h-[52vh] overflow-hidden">
        <div ref={imageRef} className="absolute inset-0">
          <img 
            src="/reveal_image.jpg" 
            alt="City skyline"
            className="w-full h-[120%] object-cover grayscale-img"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="px-[6vw] pb-[10vh]">
        {/* Headline */}
        <div ref={headlineRef} className="relative -mt-[6vh] z-[5] mb-12">
          <h2 className="font-heading text-[clamp(32px,4vw,56px)] text-[#F2F2F0] mb-4">
            СЛЕД ОБРЫВАЕТСЯ ЗДЕСЬ
          </h2>
          <p className="font-body text-xl text-[#A6A6AA]">
            Но настоящая работа только начинается.
          </p>
        </div>

        {/* Stats Grid */}
        <div 
          ref={statsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-[3vw] mb-12"
        >
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="stat-item evidence-card p-6 text-center"
            >
              <stat.icon className="w-8 h-8 text-[#C9A86A] mx-auto mb-4" />
              <div className="font-heading text-3xl md:text-4xl text-[#F2F2F0] mb-2">
                {stat.value}
              </div>
              <p className="font-body text-sm text-[#A6A6AA]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Outcome Paragraph */}
        <div className="max-w-[780px] mx-auto text-center">
          <p 
            ref={paragraphRef}
            className="font-body text-lg md:text-xl text-[#F2F2F0] leading-relaxed mb-8"
          >
            {getOutcomeMessage()}
          </p>
          
          <div className="border-t border-white/10 pt-8">
            <p className="font-heading text-2xl text-[#C9A86A] italic">
              «Стигма — настоящий убийца. Тестирование и лечение спасают жизни.»
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
