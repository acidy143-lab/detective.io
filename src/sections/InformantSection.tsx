import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGame } from '@/context/GameContext';
import { AlertTriangle, CheckCircle, MessageSquare } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function InformantSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const informantRef = useRef<HTMLDivElement>(null);
  const dialogueRef = useRef<HTMLDivElement>(null);
  const choicesRef = useRef<HTMLDivElement>(null);
  
  const { makeChoice, takeDamage, findEvidence } = useGame();
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const choices = [
    {
      id: 'confidentiality',
      text: 'Гарантировать конфиденциальность',
      isCorrect: true,
      feedback: 'Хорошо. Доверие покупает ответы. Информатор открывается.',
    },
    {
      id: 'evidence',
      text: 'Упомянуть улику с флаконом',
      isCorrect: false,
      feedback: 'Слишком агрессивно. Он замыкается. Вы надавили слишком сильно.',
    },
  ];

  const handleChoice = (choiceId: string, isCorrect: boolean) => {
    if (selectedChoice) return;
    
    setSelectedChoice(choiceId);
    makeChoice('informant', choiceId, isCorrect);
    
    if (isCorrect) {
      findEvidence('newspaper');
    } else {
      takeDamage(25);
    }
    
    setShowFeedback(true);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const informant = informantRef.current;
    const dialogue = dialogueRef.current;
    const choicesEl = choicesRef.current;

    if (!section || !bg || !informant || !dialogue || !choicesEl) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(bg, 
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(informant, 
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(dialogue, 
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      scrollTl.fromTo(choicesEl, 
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.15
      );

      // EXIT (70-100%)
      scrollTl.fromTo(bg, 
        { scale: 1, opacity: 1 },
        { scale: 1.05, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(informant, 
        { x: 0, opacity: 1 },
        { x: '-20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(dialogue, 
        { y: 0, opacity: 1 },
        { y: '-12vh', opacity: 0, ease: 'power2.in' },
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
      className="noir-section-pinned bg-[#141419] z-40"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 z-[1]">
        <img 
          src="/foggy_street_bg.jpg" 
          alt="Foggy street"
          className="w-full h-full object-cover grayscale-img"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/60" />
      </div>

      {/* Informant Figure */}
      <div 
        ref={informantRef}
        className="absolute left-[6vw] top-1/2 -translate-y-1/2 w-[30vw] max-w-[460px] z-[4]"
      >
        <img 
          src="/informant_figure.png" 
          alt="Mysterious informant"
          className="w-full h-auto grayscale-img"
        />
      </div>

      {/* Dialogue Panel */}
      <div 
        ref={dialogueRef}
        className="absolute right-[6vw] top-1/2 -translate-y-1/2 w-[40vw] max-w-[600px] z-[5]"
      >
        <div className="evidence-card p-6 md:p-8">
          <div className="flex items-center gap-2 mb-6">
            <MessageSquare className="w-4 h-4 text-[#C9A86A]" />
            <span className="font-mono text-xs text-[#C9A86A] tracking-widest uppercase">
              Информатор
            </span>
          </div>

          <div className="mb-8">
            <p className="font-body text-lg text-[#F2F2F0] leading-relaxed">
              «Вы спрашиваете о клинике? Люди не говорят. Слишком много стыда. У каждого в этом городе есть что скрывать.»
            </p>
          </div>

          <div className="border-t border-white/10 pt-6">
            <p className="font-mono text-xs text-[#A6A6AA] tracking-wider mb-4">
              КАК ВЫ ОТВЕЧАЕТЕ?
            </p>

            <div ref={choicesRef} className="space-y-3">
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
              <div className={`mt-4 p-4 border ${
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
      </div>
    </section>
  );
}
