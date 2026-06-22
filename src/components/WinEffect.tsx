import { useGameStore } from '@/store/gameStore';
import { Trophy, RotateCcw, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function WinEffect() {
  const showWin = useGameStore(s => s.showWin);
  const setShowWin = useGameStore(s => s.setShowWin);
  const elapsedTime = useGameStore(s => s.elapsedTime);
  const initGame = useGameStore(s => s.initGame);
  const difficulty = useGameStore(s => s.difficulty);
  const navigate = useNavigate();

  if (!showWin) return null;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}分${s}秒`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 animate-fade-in">
      <div className="relative animate-win-pop rounded-2xl bg-gradient-to-b from-[#3C2A16] to-[#1A1008] border-2 border-[#DAA520] p-8 shadow-[0_0_60px_rgba(218,165,32,0.3)] max-w-sm w-full mx-4">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#DAA520] to-[#B8860B] shadow-lg shadow-[#DAA520]/30">
            <Trophy size={28} className="text-[#3C2400]" />
          </div>
        </div>

        <h2
          className="text-center text-3xl font-bold text-[#DAA520] mt-4 mb-2"
          style={{ fontFamily: '"Ma Shan Zheng", cursive' }}
        >
          发掘完成！
        </h2>
        <p className="text-center text-[#A08050] mb-6">
          探方已全部发掘，文物安全出土
        </p>

        <div className="rounded-lg bg-[#2C1E0F] border border-[#5C4020] p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#A08050]">发掘用时</span>
            <span className="text-[#DAA520] font-bold font-mono">{formatTime(elapsedTime)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#A08050]">探方规模</span>
            <span className="text-[#E0C078] font-bold">
              {difficulty === 'beginner' ? '初级 10×10' : '中级 16×16'}
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate('/')}
            className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-[#5C4020] py-3 text-[#A08050] font-bold hover:bg-[#6B4F1D] transition-colors border border-[#8B6914]"
          >
            <Home size={18} />
            返回
          </button>
          <button
            onClick={() => {
              setShowWin(false);
              initGame(difficulty);
            }}
            className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#DAA520] to-[#B8860B] py-3 text-[#3C2400] font-bold hover:from-[#E0B830] hover:to-[#C89610] transition-all shadow-lg"
          >
            <RotateCcw size={18} />
            再来一局
          </button>
        </div>
      </div>
    </div>
  );
}
