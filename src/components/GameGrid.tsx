import { useGameStore } from '@/store/gameStore';
import GameCell from './GameCell';

export default function GameGrid() {
  const grid = useGameStore(s => s.grid);
  const rows = useGameStore(s => s.rows);
  const cols = useGameStore(s => s.cols);
  const explodedCell = useGameStore(s => s.explodedCell);
  const isShaking = useGameStore(s => s.isShaking);

  const cellSize = rows <= 10 ? 48 : 32;

  return (
    <div
      className={`inline-grid gap-0 border-4 border-[#6B4F1D] bg-[#5C4020] p-0 shadow-[0_4px_20px_rgba(0,0,0,0.5)] ${isShaking ? 'animate-shake' : ''}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
        gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
      }}
    >
      {grid.map((row, r) =>
        row.map((cell, c) => (
          <GameCell
            key={`${r}-${c}`}
            cell={cell}
            exploded={explodedCell !== null && explodedCell[0] === r && explodedCell[1] === c}
          />
        ))
      )}
    </div>
  );
}
