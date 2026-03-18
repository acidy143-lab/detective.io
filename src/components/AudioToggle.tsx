import { useAudio } from '@/context/AudioContext';
import { Volume2, VolumeX } from 'lucide-react';

export function AudioToggle() {
  const { isPlaying, toggleAudio } = useAudio();

  return (
    <button
      onClick={toggleAudio}
      className={`flex items-center gap-2 px-4 py-2 border transition-all duration-300 ${
        isPlaying
          ? 'border-[#C9A86A] bg-[#C9A86A]/20 text-[#C9A86A]'
          : 'border-white/20 bg-black/60 text-[#A6A6AA] hover:border-[#C9A86A]/50'
      }`}
    >
      {isPlaying ? (
        <Volume2 className="w-4 h-4" />
      ) : (
        <VolumeX className="w-4 h-4" />
      )}
      <span className="font-mono text-xs tracking-widest uppercase">
        {isPlaying ? 'Звук вкл.' : 'Звук выкл.'}
      </span>
    </button>
  );
}
