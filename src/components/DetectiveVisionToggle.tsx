import { useGame } from '@/context/GameContext';
import { Eye, EyeOff } from 'lucide-react';

export function DetectiveVisionToggle() {
  const { detectiveVisionActive, toggleDetectiveVision } = useGame();

  return (
    <button
      onClick={toggleDetectiveVision}
      className={`flex items-center gap-2 px-4 py-2 border transition-all duration-300 ${
        detectiveVisionActive
          ? 'border-[#C9A86A] bg-[#C9A86A]/20 text-[#C9A86A]'
          : 'border-white/20 bg-black/60 text-[#A6A6AA] hover:border-[#C9A86A]/50'
      }`}
    >
      {detectiveVisionActive ? (
        <Eye className="w-4 h-4" />
      ) : (
        <EyeOff className="w-4 h-4" />
      )}
      <span className="font-mono text-xs tracking-widest uppercase">
        Детективное зрение
      </span>
    </button>
  );
}
