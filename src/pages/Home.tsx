import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { Scroll, Pickaxe, Trophy, Clock } from 'lucide-react';
import type { Difficulty } from '@/types/game';

export default function Home() {
  const navigate = useNavigate();
  const initGame = useGameStore(s => s.initGame);
  const bestRecords = useGameStore(s => s.bestRecords);
  const collection = useGameStore(s => s.collection);

  const totalCollection = collection.pottery + collection.coin + collection.porcelain;

  const startGame = (difficulty: Difficulty) => {
    initGame(difficulty);
    navigate('/game');
  };

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return '--:--';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2C1E0F] via-[#3C2A16] to-[#1A1008] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C4A35A' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative z-10 w-full max-w-lg">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center mb-4">
            <Pickaxe size={48} className="text-[#DAA520]" />
          </div>
          <h1
            className="text-5xl font-bold text-[#DAA520] mb-3 tracking-wide"
            style={{ fontFamily: '"Ma Shan Zheng", cursive' }}
          >
            扫雷探宝
          </h1>
          <p className="text-[#A08050] text-lg">考古发掘 · 寻找文物 · 小心火药</p>
        </div>

        <div className="space-y-4 mb-8">
          <button
            onClick={() => startGame('beginner')}
            className="w-full group relative overflow-hidden rounded-xl bg-gradient-to-b from-[#8B6914] to-[#6B4F1D] border-2 border-[#A08050] p-6 text-left shadow-lg hover:shadow-[0_0_30px_rgba(218,165,32,0.2)] transition-all hover:from-[#9B7924] hover:to-[#7B5F2D]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#DAA520]/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <div className="relative flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3C2400]/50 border border-[#DAA520]/30">
                <span className="text-2xl">🏺</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#E0C078]" style={{ fontFamily: '"Ma Shan Zheng", cursive' }}>
                  初级探方
                </h3>
                <p className="text-sm text-[#A08050]">10×10 浅层探方 · 10处火药</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-[#DAA520]">
                  <Clock size={14} />
                  <span className="font-mono text-sm">{formatTime(bestRecords.beginner)}</span>
                </div>
                <p className="text-xs text-[#8B6914]">最快纪录</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => startGame('intermediate')}
            className="w-full group relative overflow-hidden rounded-xl bg-gradient-to-b from-[#6B4F1D] to-[#4A3510] border-2 border-[#8B6914] p-6 text-left shadow-lg hover:shadow-[0_0_30px_rgba(218,165,32,0.2)] transition-all hover:from-[#7B5F2D] hover:to-[#5A4520]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#DAA520]/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <div className="relative flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3C2400]/50 border border-[#CC3333]/30">
                <span className="text-2xl">⛏️</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#E0C078]" style={{ fontFamily: '"Ma Shan Zheng", cursive' }}>
                  中级探方
                </h3>
                <p className="text-sm text-[#A08050]">16×16 深层探方 · 40处火药</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-[#DAA520]">
                  <Clock size={14} />
                  <span className="font-mono text-sm">{formatTime(bestRecords.intermediate)}</span>
                </div>
                <p className="text-xs text-[#8B6914]">最快纪录</p>
              </div>
            </div>
          </button>
        </div>

        <div className="rounded-xl bg-[#2C1E0F]/80 border border-[#5C4020] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#DAA520]">
              <Scroll size={20} />
              <span className="font-bold">收藏册</span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-[#8B4513]">🏺 陶片 {collection.pottery}</span>
              <span className="text-[#DAA520]">🪙 铜钱 {collection.coin}</span>
              <span className="text-[#6D4C41]">🏺 碎瓷 {collection.porcelain}</span>
            </div>
            <div className="flex items-center gap-1 text-[#2E8B57]">
              <Trophy size={16} />
              <span className="font-bold">{totalCollection}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-[#5C4020]">
          <p>左键开挖 · 右键插旗标记火药 · 挖出所有文物即获胜</p>
        </div>
      </div>
    </div>
  );
}
