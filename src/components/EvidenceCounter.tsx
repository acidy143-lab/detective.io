import { useGame } from '@/context/GameContext';
import { FileText } from 'lucide-react';

export function EvidenceCounter() {
  const { evidenceCount } = useGame();
  const totalEvidence = 5;

  return (
    <div className="flex items-center gap-2 text-[#C9A86A]">
      <FileText className="w-4 h-4" />
      <span className="font-mono text-xs tracking-widest uppercase">
        Улики {evidenceCount.toString().padStart(2, '0')}/{totalEvidence}
      </span>
    </div>
  );
}
