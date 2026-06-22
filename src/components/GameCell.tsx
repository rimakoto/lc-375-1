import type { Cell as CellType } from '@/types/game';
import { useGameStore } from '@/store/gameStore';

const NUMBER_COLORS: Record<number, string> = {
  1: '#3B7DD8',
  2: '#2E8B57',
  3: '#CC3333',
  4: '#6A1B9A',
  5: '#B71C1C',
  6: '#00838F',
  7: '#424242',
  8: '#8D6E63',
};

function ArtifactIcon({ type, size = 14 }: { type: string; size?: number }) {
  if (type === 'pottery') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#8B4513" strokeWidth="2">
        <path d="M8 4h8v2l2 4v4c0 3-2 6-6 8-4-2-6-5-6-8v-4l2-4V4z" />
        <line x1="8" y1="4" x2="16" y2="4" />
      </svg>
    );
  }
  if (type === 'coin') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#DAA520" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <rect x="9" y="9" width="6" height="6" rx="0.5" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#6D4C41" strokeWidth="2">
      <path d="M6 8c0-3 2-5 6-5s6 2 6 5c0 2-1 3-2 4v5a2 2 0 01-2 2h-4a2 2 0 01-2-2v-5c-1-1-2-2-2-4z" />
      <line x1="9" y1="6" x2="15" y2="6" />
      <path d="M9 10c1 1 5 1 6 0" />
    </svg>
  );
}

interface CellProps {
  cell: CellType;
  exploded: boolean;
}

export default function GameCell({ cell, exploded }: CellProps) {
  const handleCellClick = useGameStore(s => s.handleCellClick);
  const handleCellRightClick = useGameStore(s => s.handleCellRightClick);

  const onClick = () => handleCellClick(cell.row, cell.col);
  const onContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    handleCellRightClick(cell.row, cell.col);
  };

  const isRevealed = cell.state === 'revealed';
  const isFlagged = cell.state === 'flagged';
  const isHidden = cell.state === 'hidden';
  const isMine = cell.content === 'mine';
  const isExploded = exploded && isMine;

  let content: React.ReactNode = null;
  let cellClass = '';

  if (isHidden) {
    cellClass =
      'bg-gradient-to-b from-[#D4B068] to-[#B8943C] border-t-[#E0C078] border-l-[#E0C078] border-b-[#8B6914] border-r-[#8B6914] border-2 cursor-pointer hover:from-[#DEBA72] hover:to-[#C29E46] active:from-[#B8943C] active:to-[#A8842C] transition-all duration-100';
  } else if (isFlagged) {
    cellClass =
      'bg-gradient-to-b from-[#D4B068] to-[#B8943C] border-t-[#E0C078] border-l-[#E0C078] border-b-[#8B6914] border-r-[#8B6914] border-2 cursor-pointer hover:from-[#DEBA72] hover:to-[#C29E46] transition-all duration-100';
    content = <span className="text-base leading-none">🚩</span>;
  } else if (isRevealed) {
    if (isMine) {
      if (isExploded) {
        cellClass =
          'bg-[#8B0000] border border-[#5C0000] shadow-inner';
        content = <span className="text-base leading-none">💥</span>;
      } else {
        cellClass =
          'bg-[#C9A96E] border border-[#A08050] shadow-inner';
        content = <span className="text-base leading-none">💣</span>;
      }
    } else if (cell.adjacentMines > 0) {
      cellClass =
        'bg-[#A08050] border border-[#8B6C3A] shadow-inner';
      content = (
        <div className="flex flex-col items-center justify-center gap-0">
          <span
            className="font-black leading-none"
            style={{
              color: NUMBER_COLORS[cell.adjacentMines] || '#333',
              fontSize: cell.adjacentMines >= 7 ? '12px' : '14px',
            }}
          >
            {cell.adjacentMines}
          </span>
          {cell.artifactType && (
            <ArtifactIcon type={cell.artifactType} size={10} />
          )}
        </div>
      );
    } else {
      cellClass =
        'bg-[#8B7340] border border-[#7A6230] shadow-inner';
    }
  }

  return (
    <div
      className={`flex items-center justify-center select-none ${cellClass}`}
      style={{
        width: '100%',
        height: '100%',
        aspectRatio: '1',
      }}
      onClick={onClick}
      onContextMenu={onContextMenu}
    >
      {content}
    </div>
  );
}
