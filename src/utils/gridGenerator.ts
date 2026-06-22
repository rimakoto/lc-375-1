import type { Cell, CellContent, ArtifactType, Difficulty, DifficultyConfig } from '@/types/game';

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  beginner: { rows: 10, cols: 10, mineCount: 10, label: '初级探方' },
  intermediate: { rows: 16, cols: 16, mineCount: 40, label: '中级探方' },
};

function getRandomArtifact(): ArtifactType {
  const r = Math.random();
  if (r < 0.6) return 'pottery';
  if (r < 0.85) return 'coin';
  return 'porcelain';
}

function getNeighbors(row: number, col: number, rows: number, cols: number): [number, number][] {
  const neighbors: [number, number][] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        neighbors.push([nr, nc]);
      }
    }
  }
  return neighbors;
}

export function generateGrid(
  rows: number,
  cols: number,
  mineCount: number,
  safeRow: number,
  safeCol: number
): Cell[][] {
  const grid: Cell[][] = [];
  for (let r = 0; r < rows; r++) {
    grid[r] = [];
    for (let c = 0; c < cols; c++) {
      grid[r][c] = {
        row: r,
        col: c,
        state: 'hidden',
        content: 'empty',
        adjacentMines: 0,
      };
    }
  }

  const safeZone = new Set<string>();
  safeZone.add(`${safeRow},${safeCol}`);
  for (const [nr, nc] of getNeighbors(safeRow, safeCol, rows, cols)) {
    safeZone.add(`${nr},${nc}`);
  }

  const availablePositions: [number, number][] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!safeZone.has(`${r},${c}`)) {
        availablePositions.push([r, c]);
      }
    }
  }

  for (let i = availablePositions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [availablePositions[i], availablePositions[j]] = [availablePositions[j], availablePositions[i]];
  }

  const minePositions = availablePositions.slice(0, mineCount);
  for (const [r, c] of minePositions) {
    grid[r][c].content = 'mine';
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c].content === 'mine') continue;
      let count = 0;
      for (const [nr, nc] of getNeighbors(r, c, rows, cols)) {
        if (grid[nr][nc].content === 'mine') count++;
      }
      grid[r][c].adjacentMines = count;
      if (count > 0) {
        grid[r][c].content = 'artifact' as CellContent;
        grid[r][c].artifactType = getRandomArtifact();
      }
    }
  }

  return grid;
}

export function floodFill(grid: Cell[][], row: number, col: number): [number, number][] {
  const rows = grid.length;
  const cols = grid[0].length;
  const revealed: [number, number][] = [];
  const visited = new Set<string>();
  const queue: [number, number][] = [[row, col]];
  visited.add(`${row},${col}`);

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    revealed.push([r, c]);

    if (grid[r][c].adjacentMines > 0) continue;

    for (const [nr, nc] of getNeighbors(r, c, rows, cols)) {
      const key = `${nr},${nc}`;
      if (visited.has(key)) continue;
      if (grid[nr][nc].state !== 'hidden') continue;
      if (grid[nr][nc].content === 'mine') continue;
      visited.add(key);
      queue.push([nr, nc]);
    }
  }

  return revealed;
}
