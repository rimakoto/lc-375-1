import { create } from 'zustand';
import type { Cell, Difficulty, GameStatus, ArtifactType } from '@/types/game';
import { DIFFICULTY_CONFIG, generateGrid, floodFill } from '@/utils/gridGenerator';
import { loadCollection, saveCollection, loadBestRecords, saveBestRecords } from '@/utils/storage';

interface GameState {
  difficulty: Difficulty;
  grid: Cell[][];
  rows: number;
  cols: number;
  mineCount: number;
  flagCount: number;
  revealedCount: number;
  totalSafe: number;
  status: GameStatus;
  startTime: number | null;
  elapsedTime: number;
  isFirstClick: boolean;
  explodedCell: [number, number] | null;
  isShaking: boolean;
  showWin: boolean;
  collection: { pottery: number; coin: number; porcelain: number };
  bestRecords: { beginner: number | null; intermediate: number | null };

  initGame: (difficulty: Difficulty) => void;
  handleCellClick: (row: number, col: number) => void;
  handleCellRightClick: (row: number, col: number) => void;
  setElapsedTime: (time: number) => void;
  setShowWin: (show: boolean) => void;
  setIsShaking: (shaking: boolean) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  difficulty: 'beginner',
  grid: [],
  rows: 10,
  cols: 10,
  mineCount: 10,
  flagCount: 0,
  revealedCount: 0,
  totalSafe: 90,
  status: 'idle',
  startTime: null,
  elapsedTime: 0,
  isFirstClick: true,
  explodedCell: null,
  isShaking: false,
  showWin: false,
  collection: loadCollection(),
  bestRecords: loadBestRecords(),

  initGame: (difficulty: Difficulty) => {
    const config = DIFFICULTY_CONFIG[difficulty];
    const grid: Cell[][] = [];
    for (let r = 0; r < config.rows; r++) {
      grid[r] = [];
      for (let c = 0; c < config.cols; c++) {
        grid[r][c] = {
          row: r,
          col: c,
          state: 'hidden',
          content: 'empty',
          adjacentMines: 0,
        };
      }
    }
    set({
      difficulty,
      grid,
      rows: config.rows,
      cols: config.cols,
      mineCount: config.mineCount,
      flagCount: 0,
      revealedCount: 0,
      totalSafe: config.rows * config.cols - config.mineCount,
      status: 'idle',
      startTime: null,
      elapsedTime: 0,
      isFirstClick: true,
      explodedCell: null,
      isShaking: false,
      showWin: false,
    });
  },

  handleCellClick: (row: number, col: number) => {
    const state = get();
    if (state.status === 'won' || state.status === 'lost') return;

    const cell = state.grid[row]?.[col];
    if (!cell || cell.state !== 'hidden') return;

    if (state.isFirstClick) {
      const newGrid = generateGrid(state.rows, state.cols, state.mineCount, row, col);
      newGrid[row][col].state = 'revealed';
      const newRevealedCount = 1;

      const now = Date.now();
      set({
        grid: newGrid,
        status: 'playing',
        startTime: now,
        isFirstClick: false,
        revealedCount: newRevealedCount,
      });

      if (newGrid[row][col].adjacentMines === 0) {
        const cellsToReveal = floodFill(newGrid, row, col);
        const updatedGrid = newGrid.map(r => r.map(c => ({ ...c })));
        let revealed = 0;
        for (const [r, c] of cellsToReveal) {
          if (updatedGrid[r][c].state !== 'revealed') {
            updatedGrid[r][c].state = 'revealed';
            revealed++;
          }
        }
        const totalCount = newRevealedCount + revealed;

        if (totalCount >= state.totalSafe) {
          const difficulty = state.difficulty;
          const bestRecords = { ...state.bestRecords };
          const currentTime = 0;
          if (bestRecords[difficulty] === null || currentTime < (bestRecords[difficulty] ?? Infinity)) {
            bestRecords[difficulty] = currentTime;
            saveBestRecords(bestRecords);
          }

          let artifactCount = 0;
          const newCollection = { ...state.collection };
          for (let r = 0; r < state.rows; r++) {
            for (let c = 0; c < state.cols; c++) {
              if (updatedGrid[r][c].content === 'artifact' && updatedGrid[r][c].artifactType && updatedGrid[r][c].state === 'revealed') {
                artifactCount++;
                const at = updatedGrid[r][c].artifactType as ArtifactType;
                newCollection[at] = (newCollection[at] || 0) + 1;
              }
            }
          }
          saveCollection(newCollection);

          set({
            grid: updatedGrid,
            revealedCount: totalCount,
            status: 'won',
            showWin: true,
            collection: newCollection,
            bestRecords,
          });
        } else {
          set({ grid: updatedGrid, revealedCount: totalCount });
        }
      } else {
        const totalCount = 1;
        if (totalCount >= state.totalSafe) {
          set({ status: 'won', showWin: true });
        }
      }
      return;
    }

    const newGrid = state.grid.map(r => r.map(c => ({ ...c })));

    if (cell.content === 'mine') {
      newGrid[row][col].state = 'revealed';

      for (let r = 0; r < state.rows; r++) {
        for (let c = 0; c < state.cols; c++) {
          if (newGrid[r][c].content === 'mine' && newGrid[r][c].state !== 'flagged') {
            newGrid[r][c].state = 'revealed';
          }
        }
      }

      set({
        grid: newGrid,
        status: 'lost',
        explodedCell: [row, col],
        isShaking: true,
      });

      setTimeout(() => set({ isShaking: false }), 600);
      return;
    }

    if (cell.adjacentMines === 0) {
      const cellsToReveal = floodFill(newGrid, row, col);
      let revealed = 0;
      for (const [r, c] of cellsToReveal) {
        if (newGrid[r][c].state !== 'revealed') {
          newGrid[r][c].state = 'revealed';
          revealed++;
        }
      }
      const totalCount = state.revealedCount + revealed;

      if (totalCount >= state.totalSafe) {
        const difficulty = state.difficulty;
        const bestRecords = { ...state.bestRecords };
        const currentTime = state.elapsedTime;
        if (bestRecords[difficulty] === null || currentTime < (bestRecords[difficulty] ?? Infinity)) {
          bestRecords[difficulty] = currentTime;
          saveBestRecords(bestRecords);
        }

        const newCollection = { ...state.collection };
        for (let r = 0; r < state.rows; r++) {
          for (let c = 0; c < state.cols; c++) {
            if (newGrid[r][c].content === 'artifact' && newGrid[r][c].artifactType && newGrid[r][c].state === 'revealed') {
              const at = newGrid[r][c].artifactType as ArtifactType;
              newCollection[at] = (newCollection[at] || 0) + 1;
            }
          }
        }
        saveCollection(newCollection);

        set({
          grid: newGrid,
          revealedCount: totalCount,
          status: 'won',
          showWin: true,
          collection: newCollection,
          bestRecords,
        });
      } else {
        set({ grid: newGrid, revealedCount: totalCount });
      }
    } else {
      newGrid[row][col].state = 'revealed';
      const totalCount = state.revealedCount + 1;

      if (totalCount >= state.totalSafe) {
        const difficulty = state.difficulty;
        const bestRecords = { ...state.bestRecords };
        const currentTime = state.elapsedTime;
        if (bestRecords[difficulty] === null || currentTime < (bestRecords[difficulty] ?? Infinity)) {
          bestRecords[difficulty] = currentTime;
          saveBestRecords(bestRecords);
        }

        const newCollection = { ...state.collection };
        for (let r = 0; r < state.rows; r++) {
          for (let c = 0; c < state.cols; c++) {
            if (newGrid[r][c].content === 'artifact' && newGrid[r][c].artifactType && newGrid[r][c].state === 'revealed') {
              const at = newGrid[r][c].artifactType as ArtifactType;
              newCollection[at] = (newCollection[at] || 0) + 1;
            }
          }
        }
        saveCollection(newCollection);

        set({
          grid: newGrid,
          revealedCount: totalCount,
          status: 'won',
          showWin: true,
          collection: newCollection,
          bestRecords,
        });
      } else {
        set({ grid: newGrid, revealedCount: totalCount });
      }
    }
  },

  handleCellRightClick: (row: number, col: number) => {
    const state = get();
    if (state.status === 'won' || state.status === 'lost') return;
    if (state.isFirstClick) return;

    const cell = state.grid[row]?.[col];
    if (!cell || cell.state === 'revealed') return;

    const newGrid = state.grid.map(r => r.map(c => ({ ...c })));
    if (newGrid[row][col].state === 'flagged') {
      newGrid[row][col].state = 'hidden';
      set({ grid: newGrid, flagCount: state.flagCount - 1 });
    } else if (newGrid[row][col].state === 'hidden') {
      newGrid[row][col].state = 'flagged';
      set({ grid: newGrid, flagCount: state.flagCount + 1 });
    }
  },

  setElapsedTime: (time: number) => set({ elapsedTime: time }),
  setShowWin: (show: boolean) => set({ showWin: show }),
  setIsShaking: (shaking: boolean) => set({ isShaking: shaking }),
}));
