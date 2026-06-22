export type CellState = 'hidden' | 'revealed' | 'flagged';
export type CellContent = 'empty' | 'mine' | 'artifact';
export type ArtifactType = 'pottery' | 'coin' | 'porcelain';
export type Difficulty = 'beginner' | 'intermediate';
export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export interface Cell {
  row: number;
  col: number;
  state: CellState;
  content: CellContent;
  artifactType?: ArtifactType;
  adjacentMines: number;
}

export interface CollectionRecord {
  pottery: number;
  coin: number;
  porcelain: number;
}

export interface BestRecord {
  beginner: number | null;
  intermediate: number | null;
}

export interface DifficultyConfig {
  rows: number;
  cols: number;
  mineCount: number;
  label: string;
}
