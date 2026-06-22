import { useGameStore } from '@/store/gameStore';
import { Skull, RotateCcw, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function GameOverEffect() {
  const status = useGameStore(s => s.status);
  const initGame = useGameStore(s => s.initGame);
  const difficulty = useGameStore(s => s.difficulty);
  const navigate = useNavigate();

  if (status !== 'lost') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 animate-fade-in">
      <div className="relative animate-win-pop rounded-2xl bg-gradient-to-b from-[#3C1A0A] to-[#1A0804] border-2 border-[#CC3333] p-8 shadow-[0_0_60px_rgba(204,51,51,0.3)] max-w-sm w-full mx-4">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#CC3333] to-[#8B0000] shadow-lg shadow-[#CC3333]/30">
            <Skull size={28} className="text-white" />
          </div>
        </div>

        <h2
          className="text-center text-3xl font-bold text-[#CC3333] mt-4 mb-2"
          style={{ fontFamily: '"Ma Shan Zheng", cursive' }}
        >
          火药引爆！
        </h2>
        <p className="text-center text-[#A08050] mb-6">
          不慎触发火药，探方坍塌，本轮结束
        </p>

        <div className="flex gap-3">
          <button
            onClick={() => navigate('/')}
            className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-[#5C4020] py-3 text-[#A08050] font-bold hover:bg-[#6B4F1D] transition-colors border border-[#8B6914]"
          >
            <Home size={18} />
            返回
          </button>
          <button
            onClick={() => initGame(difficulty)}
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
