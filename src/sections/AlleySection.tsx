import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGame } from '@/context/GameContext';
import { AlertTriangle, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function AlleySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const detectiveRef = useRef<HTMLDivElement>(null);
  const clueRef = useRef<HTMLDivElement>(null);
  const choicesRef = useRef<HTMLDivElement>(null);
  
  const { findEvidence, makeChoice, takeDamage } = useGame();
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const choices = [
    {
      id: 'check-vial',
      text: 'Проверить флакон на отпечатки',
      isCorrect: true,
      feedback: 'Верная интуиция. На этикетке — название клиники. Ещё одна зацепка.',
    },
    {
      id: 'ask-witness',
      text: 'Спросить свидетеля на другой стороне улицы',
      isCorrect: false,
      feedback: 'Свидетель уже растворился в тумане. Время потеряно.',
    },
  ];

  const handleChoice = (choiceId: string, isCorrect: boolean) => {
    if (selectedChoice) return;
    
    setSelectedChoice(choiceId);
    makeChoice('alley', choiceId, isCorrect);
    
    if (isCorrect) {
      findEvidence('vial');
    } else {
      takeDamage(20);
    }
    
    setShowFeedback(true);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const detective = detectiveRef.current;
    const clue = clueRef.current;
    const choicesEl = choicesRef.current;

    if (!section || !bg || !detective || !clue || !choicesEl) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(bg, 
        { opacity: 0, scale: 1.08 },
        { opacity: 1, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(detective, 
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(clue, 
        { x: '-60vw', rotate: -6, opacity: 0 },
        { x: 0, rotate: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(choicesEl.children, 
        { y: '18vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
        0.12
      );

      // EXIT (70-100%)
      scrollTl.fromTo(bg, 
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(detective, 
        { x: 0, opacity: 1 },
        { x: '-30vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(clue, 
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(choicesEl, 
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="noir-section-pinned bg-[#141419] z-20"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 z-[1]">
        <img 
          src="/alley_wall_bg.jpg" 
          alt="Dark alley"
          className="w-full h-full object-cover grayscale-img"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/50" />
      </div>

      {/* Detective Silhouette */}
      <div 
        ref={detectiveRef}
        className="absolute right-[6vw] bottom-[10vh] w-[34vw] max-w-[520px] z-[4]"
      >
        <img 
          src="/detective_silhouette.png" 
          alt="Detective"
          className="w-full h-auto grayscale-img"
        />
      </div>

      {/* Clue Card */}
      <div 
        ref={clueRef}
        className="absolute left-[10vw] top-1/2 -translate-y-1/2 w-[34vw] max-w-[520px] z-[5]"
      >
        <div className="evidence-card p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#C9A86A]" />
            <span className="font-mono text-xs text-[#C9A86A] tracking-widest uppercase">
              Улика найдена
            </span>
          </div>
          
          <h3 className="font-heading text-2xl md:text-3xl text-[#F2F2F0] mb-4">
            ВЫБРОШЕННЫЙ ФЛАКОН
          </h3>
          
          <p className="font-body text-[#A6A6AA] leading-relaxed mb-6">
            Выброшенная этикетка флакона: <span className="text-[#C9A86A]">«PrEP — ЗАПАС НА 30 ДНЕЙ».</span> Кто-то здесь пытался защититься.
          </p>

          {showFeedback && selectedChoice && (
            <div className={`p-4 border ${
              choices.find(c => c.id === selectedChoice)?.isCorrect 
                ? 'border-green-500/50 bg-green-950/30' 
                : 'border-red-500/50 bg-red-950/30'
            }`}>
              <div className="flex items-start gap-3">
                {choices.find(c => c.id === selectedChoice)?.isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                )}
                <p className={`font-body text-sm ${
                  choices.find(c => c.id === selectedChoice)?.isCorrect 
                    ? 'text-green-400' 
                    : 'text-red-400'
                }`}>
                  {choices.find(c => c.id === selectedChoice)?.feedback}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Choice Buttons */}
      <div 
        ref={choicesRef}
        className="absolute left-[10vw] top-[72%] w-[34vw] max-w-[520px] z-[6] space-y-3"
      >
        {choices.map((choice) => (
          <button
            key={choice.id}
            onClick={() => handleChoice(choice.id, choice.isCorrect)}
            disabled={selectedChoice !== null}
            className={`choice-button w-full ${
              selectedChoice === choice.id
                ? choice.isCorrect ? 'correct' : 'wrong'
                : selectedChoice !== null
                ? 'opacity-50'
                : ''
            }`}
          >
            <span className="font-mono text-xs text-[#A6A6AA] block mb-1">
              ВАРИАНТ {choice.id === 'check-vial' ? 'А' : 'Б'}
            </span>
            <span className="font-body text-[#F2F2F0]">{choice.text}</span>
          </button>
        ))}
        
        <p className="font-mono text-xs text-[#A6A6AA] mt-4">
          Выбирайте осторожно. Неверные шаги стоят времени.
        </p>
      </div>
    </section>
  );
}
