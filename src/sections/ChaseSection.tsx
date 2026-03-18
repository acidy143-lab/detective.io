import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGame } from '@/context/GameContext';
import { AlertTriangle, CheckCircle, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ChaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const detectiveRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  
  const { makeChoice, takeDamage, findEvidence } = useGame();
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const choices = [
    {
      id: 'shortcut',
      text: 'Срезать через переулок',
      isCorrect: true,
      feedback: 'Вы перехватили их на углу. След не остыл.',
    },
    {
      id: 'follow',
      text: 'Идти по главной улице',
      isCorrect: false,
      feedback: 'Слишком медленно. Они растворяются в толпе.',
    },
  ];

  const handleChoice = (choiceId: string, isCorrect: boolean) => {
    if (selectedChoice) return;
    
    setSelectedChoice(choiceId);
    makeChoice('chase', choiceId, isCorrect);
    
    if (isCorrect) {
      findEvidence('photo');
    } else {
      takeDamage(30);
    }
    
    setShowFeedback(true);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const detective = detectiveRef.current;
    const prompt = promptRef.current;

    if (!section || !bg || !detective || !prompt) return;

    const ctx = gsap.context(() => {
      // Breathing animation for detective
      gsap.to(detective, {
        y: -6,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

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
        { opacity: 0, x: '-12vw' },
        { opacity: 1, x: 0, ease: 'none' },
        0
      );

      scrollTl.fromTo(detective, 
        { x: '70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(prompt, 
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // EXIT (70-100%)
      scrollTl.fromTo(bg, 
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(detective, 
        { x: 0, opacity: 1 },
        { x: '-40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(prompt, 
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="noir-section-pinned bg-[#0B0B0D] z-50"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 z-[1]">
        <img 
          src="/chase_street_bg.jpg" 
          alt="Chase street"
          className="w-full h-full object-cover grayscale-img"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-transparent to-black/50" />
      </div>

      {/* Detective Running */}
      <div 
        ref={detectiveRef}
        className="absolute right-[6vw] bottom-[10vh] w-[36vw] max-w-[540px] z-[4]"
      >
        <img 
          src="/detective_running.png" 
          alt="Detective running"
          className="w-full h-auto grayscale-img"
        />
      </div>

      {/* Action Prompt */}
      <div 
        ref={promptRef}
        className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 z-[6] w-[90%] max-w-[600px]"
      >
        <div className="evidence-card p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-[#C9A86A]" />
            <span className="font-mono text-xs text-[#C9A86A] tracking-widest uppercase">
              Быстрое решение
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl text-[#F2F2F0] mb-4">
            НЕ ПОТЕРЯЙ СЛЕД
          </h2>
          
          <p className="font-body text-[#A6A6AA] mb-8">
            Подозреваемый уходит. Нужно действовать быстро.
          </p>

          <div className="space-y-3">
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
                <span className="font-body text-[#F2F2F0]">{choice.text}</span>
              </button>
            ))}
          </div>

          {showFeedback && selectedChoice && (
            <div className={`mt-6 p-4 border ${
              choices.find(c => c.id === selectedChoice)?.isCorrect 
                ? 'border-green-500/50 bg-green-950/30' 
                : 'border-red-500/50 bg-red-950/30'
            }`}>
              <div className="flex items-start gap-3 justify-center">
                {choices.find(c => c.id === selectedChoice)?.isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                )}
                <p className={`font-body text-sm text-left ${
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
    </section>
  );
}
