import { useGame } from '@/context/GameContext';
import { Heart } from 'lucide-react';

export function HealthBar() {
  const { health, maxHealth } = useGame();
  const percentage = (health / maxHealth) * 100;
  
  let barColor = 'from-[#C9A86A] to-[#F2F2F0]';
  if (percentage < 50) {
    barColor = 'from-red-600 to-red-400';
  } else if (percentage < 75) {
    barColor = 'from-yellow-600 to-yellow-400';
  }

  return (
    <div className="flex items-center gap-3">
      <Heart className={`w-4 h-4 ${percentage < 30 ? 'text-red-500 animate-pulse' : 'text-[#C9A86A]'}`} />
      <div className="w-32 health-bar">
        <div 
          className={`health-bar-fill bg-gradient-to-r ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="font-mono text-xs text-[#A6A6AA]">
        {health}/{maxHealth}
      </span>
    </div>
  );
}
