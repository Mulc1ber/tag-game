export type GameMode = "numbers" | "image";
export type Difficulty = "easy" | "medium" | "hard";

export interface Tile {
  id: number | null;
  value: number | null;
  isEmpty: boolean;
}

export interface ControlPanelProps {
  gameMode: GameMode;
  onModeChange: (mode: GameMode) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onNewGame: () => void;
}

export interface GameBoardProps {
  tiles: Tile[];
  gridSize: number;
  gameMode: GameMode;
  gameImage: string | null;
  onTileClick: (index: number) => void;
}

export interface WinModalProps {
  isOpen: boolean;
  message: string;
  onClose: () => void;
}
