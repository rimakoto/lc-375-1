import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { useTimer } from '@/hooks/useTimer';
import GameGrid from '@/components/GameGrid';
import StatusBar from '@/components/StatusBar';
import CollectionPanel from '@/components/CollectionPanel';
import WinEffect from '@/components/WinEffect';
import GameOverEffect from '@/components/GameOverEffect';
import ExplosionEffect from '@/components/ExplosionEffect';
import { ArrowLeft, RotateCcw } from 'lucide-react';

export default function Game() {
  const navigate = useNavigate();
  const status = useGameStore(s => s.status);
  const difficulty = useGameStore(s => s.difficulty);
  const initGame = useGameStore(s => s.initGame);
  const rows = useGameStore(s => s.rows);

  useTimer();

  useEffect(() => {
    const grid = useGameStore.getState().grid;
    if (!grid || grid.length === 0) {
      navigate('/');
    }
  }, [navigate]);

  const handleRestart = () => {
    initGame(difficulty);
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2C1E0F] via-[#3C2A16] to-[#1A1008] flex flex-col items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C4A35A' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative z-10 w-full max-w-4xl mx-auto p-4 flex flex-col items-center gap-4">
        <div className="w-full flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 rounded-lg bg-[#5C4020] px-4 py-2 text-[#A08050] hover:bg-[#6B4F1D] transition-colors border border-[#8B6914]"
          >
            <ArrowLeft size={18} />
            返回
          </button>

          <h1
            className="text-2xl font-bold text-[#DAA520]"
            style={{ fontFamily: '"Ma Shan Zheng", cursive' }}
          >
            {status === 'won' ? '发掘完成' : status === 'lost' ? '火药引爆' : '扫雷探宝'}
          </h1>

          <button
            onClick={handleRestart}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#8B6914] to-[#6B4F1D] px-4 py-2 text-[#E0C078] hover:from-[#9B7924] hover:to-[#7B5F2D] transition-all border border-[#A08050]"
          >
            <RotateCcw size={18} />
            重新开始
          </button>
        </div>

        <div className="w-full max-w-fit">
          <StatusBar />
        </div>

        <div className="flex items-center justify-center py-2">
          <GameGrid />
        </div>

        {status === 'idle' && (
          <div className="text-[#A08050] text-sm animate-pulse">
            点击任意格子开始发掘...
          </div>
        )}
      </div>

      <CollectionPanel />
      <WinEffect />
      <GameOverEffect />
      <ExplosionEffect />
    </div>
  );
}
