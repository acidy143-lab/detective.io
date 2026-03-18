import { EvidenceCounter } from './EvidenceCounter';
import { HealthBar } from './HealthBar';
import { DetectiveVisionToggle } from './DetectiveVisionToggle';
import { AudioToggle } from './AudioToggle';

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
      <div className="pointer-events-auto">
        <span className="font-heading text-lg tracking-widest text-[#F2F2F0]">
          ДЕЛО
        </span>
      </div>
      
      <div className="flex items-center gap-6 pointer-events-auto">
        <HealthBar />
        <EvidenceCounter />
        <DetectiveVisionToggle />
        <AudioToggle />
      </div>
    </header>
  );
}
