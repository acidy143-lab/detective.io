import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GameProvider } from '@/context/GameContext';
import { AudioProvider } from '@/context/AudioContext';
import { Header } from '@/components/Header';
import { HeroSection } from '@/sections/HeroSection';
import { AlleySection } from '@/sections/AlleySection';
import { SafehouseSection } from '@/sections/SafehouseSection';
import { InformantSection } from '@/sections/InformantSection';
import { ChaseSection } from '@/sections/ChaseSection';
import { RevealSection } from '@/sections/RevealSection';
import { CTASection } from '@/sections/CTASection';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLElement>(null);
  const snapTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      snapTriggerRef.current = ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with small buffer)
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            
            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      if (snapTriggerRef.current) {
        snapTriggerRef.current.kill();
      }
    };
  }, []);

  // Cleanup all ScrollTriggers on unmount
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <GameProvider>
      <AudioProvider>
        <div className="relative bg-[#0B0B0D] min-h-screen">
          {/* Grain Overlay */}
          <div className="grain-overlay" />
          
          {/* Header */}
          <Header />
          
          {/* Main Content */}
          <main ref={mainRef} className="relative">
            <HeroSection />
            <AlleySection />
            <SafehouseSection />
            <InformantSection />
            <ChaseSection />
            <RevealSection />
            <CTASection />
          </main>
        </div>
      </AudioProvider>
    </GameProvider>
  );
}

export default App;
