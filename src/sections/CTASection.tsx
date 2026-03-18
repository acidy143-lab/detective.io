import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Share2, Download, Heart, ChevronRight } from 'lucide-react';
import { useGame } from '@/context/GameContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  
  const { resetGame } = useGame();
  const [showShareDialog, setShowShareDialog] = useState(false);

  const resources = [
    {
      title: 'Найти место тестирования',
      description: 'Найдите ближайшие центры тестирования на ВИЧ',
      icon: ExternalLink,
      href: 'https://www.hiv.gov/finding-care',
    },
    {
      title: 'Узнать о PrEP/PEP',
      description: 'Эффективные профилактические препараты',
      icon: ExternalLink,
      href: 'https://www.cdc.gov/hiv/basics/prep.html',
    },
    {
      title: 'Поддержать ВИЧ-организации',
      description: 'Пожертвуйте организациям, которые меняют ситуацию',
      icon: Heart,
      href: 'https://www.unaids.org/en/donate',
    },
    {
      title: 'Скачать информационный листок',
      description: 'Распространяйте достоверную информацию',
      icon: Download,
      href: '#',
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const links = linksRef.current;

    if (!section || !content || !links) return;

    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(content, 
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: content,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

      // Links stagger
      const linkItems = links.querySelectorAll('.resource-link');
      linkItems.forEach((item, index) => {
        gsap.fromTo(item, 
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            scrollTrigger: {
              trigger: item,
              start: `top ${90 - index * 5}%`,
              end: `top ${70 - index * 5}%`,
              scrub: true,
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Тихая Эпидемия',
        text: 'Иди по следу. Раскрой правду о проблеме ВИЧ.',
        url: window.location.href,
      });
    } else {
      setShowShareDialog(true);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareDialog(false);
  };

  return (
    <section 
      ref={sectionRef}
      className="noir-section bg-[#0B0B0D] z-[70] py-[10vh] px-[6vw]"
    >
      <div className="max-w-[720px] mx-auto">
        {/* CTA Content */}
        <div ref={contentRef} className="text-center mb-16">
          <h2 className="font-heading text-[clamp(28px,3.2vw,44px)] text-[#F2F2F0] mb-4">
            ДЕЙСТВУЙТЕ
          </h2>
          <p className="font-body text-lg text-[#A6A6AA] mb-8">
            Поделитесь делом. Начните разговор. Пройдите тестирование.
          </p>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-[#C9A86A] text-[#C9A86A] hover:bg-[#C9A86A] hover:text-[#0B0B0D] transition-all duration-300 font-mono text-sm tracking-widest uppercase"
          >
            <Share2 className="w-5 h-5" />
            Поделиться делом
          </button>
        </div>

        {/* Resource Links */}
        <div ref={linksRef} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {resources.map((resource, index) => (
            <a
              key={index}
              href={resource.href}
              target="_blank"
              rel="noopener noreferrer"
              className="resource-link evidence-card p-5 flex items-start gap-4 group hover:border-[#C9A86A]/50 transition-all"
            >
              <resource.icon className="w-5 h-5 text-[#C9A86A] mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-heading text-sm text-[#F2F2F0] mb-1 group-hover:text-[#C9A86A] transition-colors">
                  {resource.title}
                </h3>
                <p className="font-body text-xs text-[#A6A6AA]">
                  {resource.description}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#A6A6AA] group-hover:text-[#C9A86A] group-hover:translate-x-1 transition-all" />
            </a>
          ))}
        </div>

        {/* Replay Button */}
        <div className="text-center mb-12">
          <button
            onClick={resetGame}
            className="font-mono text-sm text-[#A6A6AA] hover:text-[#C9A86A] transition-colors underline underline-offset-4"
          >
            Играть снова
          </button>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-8 text-center">
          <p className="font-mono text-xs text-[#A6A6AA]">
            © 2026 Тихая Эпидемия — Создано для информирования, не для прибыли.
          </p>
          <p className="font-mono text-xs text-[#A6A6AA]/60 mt-2">
            Если вам или кому-то из ваших знакомых нужна помощь, обратитесь в местный отдел здравоохранения или посетите hiv.gov
          </p>
        </footer>
      </div>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="bg-[#141419] border border-white/20 text-[#F2F2F0]">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl">Поделиться делом</DialogTitle>
            <DialogDescription className="font-body text-[#A6A6AA]">
              Помогите распространить информацию о профилактике и тестировании на ВИЧ.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <button
              onClick={handleCopyLink}
              className="w-full choice-button flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Скопировать ссылку
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
