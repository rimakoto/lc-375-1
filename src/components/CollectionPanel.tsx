import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { X, Scroll, CircleDot, Coins, Wine } from 'lucide-react';

export default function CollectionPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const collection = useGameStore(s => s.collection);

  const total = collection.pottery + collection.coin + collection.porcelain;

  const items = [
    { key: 'pottery', label: '陶片', count: collection.pottery, icon: Wine, color: '#8B4513' },
    { key: 'coin', label: '铜钱', count: collection.coin, icon: Coins, color: '#DAA520' },
    { key: 'porcelain', label: '碎瓷碗', count: collection.porcelain, icon: CircleDot, color: '#6D4C41' },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-4 top-4 z-40 flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#8B6914] to-[#6B4F1D] px-4 py-2 text-[#E0C078] shadow-lg hover:from-[#9B7924] hover:to-[#7B5F2D] transition-all border border-[#A08050]"
      >
        <Scroll size={18} />
        <span className="font-bold">收藏册</span>
        <span className="ml-1 rounded-full bg-[#DAA520] text-[#3C2400] px-2 py-0.5 text-xs font-bold">
          {total}
        </span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setIsOpen(false)}>
          <div
            className="relative w-80 rounded-xl bg-gradient-to-b from-[#2C1E0F] to-[#1A1008] border-2 border-[#8B6914] p-6 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-3 top-3 text-[#A08050] hover:text-[#E0C078] transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="text-center font-bold text-xl text-[#DAA520] mb-1" style={{ fontFamily: '"Ma Shan Zheng", cursive' }}>
              出土文物收藏册
            </h2>
            <p className="text-center text-[#A08050] text-sm mb-6">累计出土文物 {total} 件</p>

            <div className="space-y-4">
              {items.map(item => (
                <div
                  key={item.key}
                  className="flex items-center gap-4 rounded-lg bg-[#3C2A16] p-4 border border-[#5C4020]"
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${item.color}30`, border: `2px solid ${item.color}` }}
                  >
                    <item.icon size={24} style={{ color: item.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="text-[#E0C078] font-bold">{item.label}</div>
                    <div className="text-[#A08050] text-sm">出土 {item.count} 件</div>
                  </div>
                  <div
                    className="text-2xl font-black"
                    style={{ color: item.color, fontFamily: 'monospace' }}
                  >
                    {item.count}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
