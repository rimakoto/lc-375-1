import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';

interface DustParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  dx: number;
  dy: number;
  opacity: number;
}

export default function ExplosionEffect() {
  const isShaking = useGameStore(s => s.isShaking);
  const [particles, setParticles] = useState<DustParticle[]>([]);

  useEffect(() => {
    if (isShaking) {
      const newParticles: DustParticle[] = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: 50 + (Math.random() - 0.5) * 20,
        y: 50 + (Math.random() - 0.5) * 20,
        size: Math.random() * 6 + 2,
        dx: (Math.random() - 0.5) * 40,
        dy: (Math.random() - 0.5) * 40 - 10,
        opacity: 1,
      }));
      setParticles(newParticles);

      const timer = setTimeout(() => setParticles([]), 1000);
      return () => clearTimeout(timer);
    }
  }, [isShaking]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full bg-[#8B6914]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `dust-float 1s ease-out forwards`,
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
