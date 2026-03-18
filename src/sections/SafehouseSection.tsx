import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGame } from '@/context/GameContext';
import { FileText, Search, Lock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function SafehouseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const evidenceListRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  
  const { evidence, detectiveVisionActive, findEvidence } = useGame();

  const handleHiddenClueClick = (evidenceId: string) => {
    if (detectiveVisionActive) {
      findEvidence(evidenceId);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const desk = deskRef.current;
    const evidenceList = evidenceListRef.current;
    const quote = quoteRef.current;

    if (!section || !heading || !desk || !evidenceList || !quote) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(heading, 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

      // Desk photo animation
      gsap.fromTo(desk, 
        { x: '10vw', opacity: 0, rotate: 1 },
        {
          x: 0,
          opacity: 1,
          rotate: 0,
          scrollTrigger: {
            trigger: desk,
            start: 'top 80%',
            end: 'top 35%',
            scrub: true,
          }
        }
      );

      // Evidence list items
      const items = evidenceList.querySelectorAll('.evidence-item');
      items.forEach((item, index) => {
        gsap.fromTo(item, 
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            scrollTrigger: {
              trigger: item,
              start: `top ${85 - index * 10}%`,
              end: `top ${55 - index * 10}%`,
              scrub: true,
            }
          }
        );
      });

      // Quote card
      gsap.fromTo(quote, 
        { scale: 0.98, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          scrollTrigger: {
            trigger: quote,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className={`noir-section bg-[#0B0B0D] py-[8vh] px-[6vw] z-30 ${
        detectiveVisionActive ? 'detective-vision-active' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="mb-12">
          <h2 className="font-heading text-[clamp(28px,3.2vw,44px)] text-[#F2F2F0] mb-4">
            СТОЛ В УБЕЖИЩЕ
          </h2>
          <p className="font-body text-[#A6A6AA] max-w-xl">
            Каждое дело оставляет бумажный след. Вот что нам известно.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Evidence List */}
          <div ref={evidenceListRef} className="space-y-4">
            <h3 className="font-mono text-xs text-[#C9A86A] tracking-widest uppercase mb-6">
              Собранные улики
            </h3>
            
            {/* Found Evidence */}
            {evidence.filter(e => e.found).map((item) => (
              <div 
                key={item.id}
                className="evidence-item evidence-card p-5 flex items-start gap-4"
              >
                <FileText className="w-5 h-5 text-[#C9A86A] mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-heading text-sm text-[#F2F2F0] mb-1">
                    {item.title}
                  </h4>
                  <p className="font-body text-sm text-[#A6A6AA]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Hidden Clues (visible with detective vision) */}
            <div 
              id="clinic-card"
              onClick={() => handleHiddenClueClick('clinic')}
              className={`evidence-item hidden-clue evidence-card p-5 flex items-start gap-4 cursor-pointer transition-all ${
                evidence.find(e => e.id === 'clinic')?.found ? 'opacity-100' : ''
              }`}
            >
              {evidence.find(e => e.id === 'clinic')?.found ? (
                <FileText className="w-5 h-5 text-[#C9A86A] mt-1 flex-shrink-0" />
              ) : (
                <Search className="w-5 h-5 text-[#C9A86A] mt-1 flex-shrink-0" />
              )}
              <div>
                <h4 className="font-heading text-sm text-[#F2F2F0] mb-1">
                  Карточка записи в клинику
                </h4>
                <p className="font-body text-sm text-[#A6A6AA]">
                  Отменённая карточка записи из клиники в центре города. Дата — две недели назад.
                </p>
                {!evidence.find(e => e.id === 'clinic')?.found && detectiveVisionActive && (
                  <span className="font-mono text-xs text-[#C9A86A] mt-2 block">
                    Нажмите, чтобы изучить
                  </span>
                )}
              </div>
            </div>

            <div 
              id="note-card"
              onClick={() => handleHiddenClueClick('note')}
              className={`evidence-item hidden-clue evidence-card p-5 flex items-start gap-4 cursor-pointer transition-all ${
                evidence.find(e => e.id === 'note')?.found ? 'opacity-100' : ''
              }`}
            >
              {evidence.find(e => e.id === 'note')?.found ? (
                <FileText className="w-5 h-5 text-[#C9A86A] mt-1 flex-shrink-0" />
              ) : (
                <Search className="w-5 h-5 text-[#C9A86A] mt-1 flex-shrink-0" />
              )}
              <div>
                <h4 className="font-heading text-sm text-[#F2F2F0] mb-1">
                  Зашифрованная записка
                </h4>
                <p className="font-body text-sm text-[#A6A6AA]">
                  Наспех написанная записка: «Количество клеток CD4 — 340. Нужно начать лечение».
                </p>
                {!evidence.find(e => e.id === 'note')?.found && detectiveVisionActive && (
                  <span className="font-mono text-xs text-[#C9A86A] mt-2 block">
                    Нажмите, чтобы изучить
                  </span>
                )}
              </div>
            </div>

            {/* Locked Evidence */}
            <div className="evidence-item evidence-card p-5 flex items-start gap-4 opacity-40">
              <Lock className="w-5 h-5 text-[#A6A6AA] mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-heading text-sm text-[#F2F2F0] mb-1">
                  [ЗАБЛОКИРОВАНО]
                </h4>
                <p className="font-body text-sm text-[#A6A6AA]">
                  Больше улик можно найти на месте.
                </p>
              </div>
            </div>
          </div>

          {/* Desk Photo */}
          <div ref={deskRef} className="relative">
            <div className="relative overflow-hidden border border-white/10">
              <img 
                src="/safehouse_desk.jpg" 
                alt="Detective desk"
                className="w-full h-auto grayscale-img"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            
            {/* Detective Vision Hint */}
            {!detectiveVisionActive && (
              <div className="mt-4 p-4 border border-dashed border-[#C9A86A]/30">
                <p className="font-mono text-xs text-[#C9A86A] tracking-wider">
                  СОВЕТ: Активируйте Детективное зрение, чтобы найти скрытые улики
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quote Card */}
        <div 
          ref={quoteRef}
          className="max-w-3xl mx-auto text-center py-12 border-t border-b border-white/10"
        >
          <blockquote className="font-heading text-2xl md:text-3xl text-[#F2F2F0] italic mb-4">
            «Стигма скрывает правду. Улики не лгут.»
          </blockquote>
          <cite className="font-mono text-sm text-[#A6A6AA] not-italic">
            — ЗАМЕТКИ ИЗ ДЕЛА
          </cite>
        </div>
      </div>
    </section>
  );
}
