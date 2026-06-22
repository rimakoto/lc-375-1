import { useGameStore } from '@/store/gameStore';
import { Timer, Bomb, Flag, Trophy } from 'lucide-react';

export default function StatusBar() {
  const elapsedTime = useGameStore(s => s.elapsedTime);
  const flagCount = useGameStore(s => s.flagCount);
  const mineCount = useGameStore(s => s.mineCount);
  const revealedCount = useGameStore(s => s.revealedCount);
  const totalSafe = useGameStore(s => s.totalSafe);
  const status = useGameStore(s => s.status);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-[#5C4020] via-[#6B4F1D] to-[#5C4020] border-b-2 border-[#8B6914] px-4 py-2 rounded-t-lg shadow-md">
      <div className="flex items-center gap-2 text-[#E0C078]">
        <Timer size={18} />
        <span className="font-mono text-lg font-bold tracking-wider">{formatTime(elapsedTime)}</span>
      </div>

      <div className="flex items-center gap-2 text-[#DAA520]">
        <Flag size={18} />
        <span className="font-mono text-lg font-bold">{flagCount}</span>
        <span className="text-sm text-[#A08050]">/</span>
        <Bomb size={16} className="text-[#CC3333]" />
        <span className="font-mono text-lg font-bold text-[#CC3333]">{mineCount}</span>
      </div>

      <div className="flex items-center gap-2 text-[#2E8B57]">
        <Trophy size={18} />
        <span className="font-mono text-lg font-bold">{revealedCount}</span>
        <span className="text-sm text-[#A08050]">/</span>
        <span className="font-mono text-sm text-[#A08050]">{totalSafe}</span>
      </div>

      {status === 'playing' && (
        <div className="text-xs text-[#A08050] italic">左键开挖 · 右键插旗</div>
      )}
    </div>
  );
}
