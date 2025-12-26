import { useEffect, useState } from "react";
import "./App.css";
import type { Difficulty, GameMode, Tile } from "./types/types";
import { WinModal } from "./components/WinModal/WinModal";
import { GameBoard } from "./components/GameBoard/GameBoard";
import { ControlPanel } from "./components/ControlPanel/ControlPanel";

function App() {
  const [gridSize, setGridSize] = useState<number>(4);
  const [gameMode, setGameMode] = useState<GameMode>("numbers");
  const [gameImage, setGameImage] = useState<string | null>(null);
  const [moveCount, setMoveCount] = useState<number>(0);
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [isGameWon, setIsGameWon] = useState<boolean>(false);
  const [winMessage, setWinMessage] = useState<string>("");

  const tileCount = gridSize * gridSize - 1;

  const newGame = () => {
    setMoveCount(0);
    setIsGameWon(false);

    const newTiles: Tile[] = Array.from({ length: tileCount }, (_, i) => ({
      id: i + 1,
      value: i + 1,
      isEmpty: false,
    }));

    newTiles.push({ id: null, value: null, isEmpty: true });

    const shuffledTiles = shuffleTiles([...newTiles]);
    setTiles(shuffledTiles);
  };

  const shuffleTiles = (tilesToShuffle: Tile[]): Tile[] => {
    let shuffled: Tile[];
    do {
      shuffled = [...tilesToShuffle];
      for (let i = shuffled.length - 1; i > 0; i--) {
        //eslint-disable-next-line
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
    } while (!isSolvable(shuffled));
    return shuffled;
  };

  const isSolvable = (tilesArray: Tile[]): boolean => {
    const numbers = tilesArray
      .filter((tile) => tile.value !== null)
      .map((tile) => tile.value as number);

    let inversions = 0;
    for (let i = 0; i < numbers.length - 1; i++) {
      for (let j = i + 1; j < numbers.length; j++) {
        if (numbers[i] > numbers[j]) inversions++;
      }
    }

    const emptyIndex = tilesArray.findIndex((tile) => tile.isEmpty);
    const emptyRow = Math.floor(emptyIndex / gridSize);

    if (gridSize % 2 === 0) {
      return (inversions + emptyRow) % 2 === 0;
    } else {
      return inversions % 2 === 0;
    }
  };

  const handleTileClick = (index: number) => {
    if (isGameWon) return;

    const emptyIndex = tiles.findIndex((tile) => tile.isEmpty);
    const row = Math.floor(index / gridSize);
    const col = index % gridSize;
    const emptyRow = Math.floor(emptyIndex / gridSize);
    const emptyCol = emptyIndex % gridSize;

    if (
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow)
    ) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [
        newTiles[emptyIndex],
        newTiles[index],
      ];
      setTiles(newTiles);
      setMoveCount((prev) => prev + 1);
    }
  };

  const checkWin = () => {
    const sortedTiles = tiles.slice(0, -1);
    const isWin = sortedTiles.every((tile, index) => tile.value === index + 1);

    if (isWin && !isGameWon) {
      setIsGameWon(true);
      setWinMessage(`Вы решили головоломку за ${moveCount} ходов!`);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setGameImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleModeSwitch = (mode: GameMode) => {
    if (mode === "image" && !gameImage) {
      alert("Пожалуйста, сначала загрузите картинку");
      return;
    }
    setGameMode(mode);
  };

  const handleDifficultyChange = (difficulty: Difficulty) => {
    const sizeMap: Record<Difficulty, number> = {
      easy: 3,
      medium: 4,
      hard: 5,
    };
    setGridSize(sizeMap[difficulty]);
  };

  const closeModal = () => {
    setIsGameWon(false);
  };

  useEffect(() => {
    newGame();
    //eslint-disable-next-line
  }, [gridSize, gameMode, gameImage]);

  useEffect(() => {
    if (tiles.length > 0) {
      checkWin();
    }
    //eslint-disable-next-line
  }, [tiles]);

  return (
    <div className="App">
      <div className="container">
        <h1>Пятнашки</h1>

        <ControlPanel
          gameMode={gameMode}
          onModeChange={handleModeSwitch}
          onDifficultyChange={handleDifficultyChange}
          onImageUpload={handleImageUpload}
          onNewGame={newGame}
        />

        <GameBoard
          tiles={tiles}
          gridSize={gridSize}
          gameMode={gameMode}
          gameImage={gameImage}
          onTileClick={handleTileClick}
        />

        <div className="moves">
          Ходов: <span>{moveCount}</span>
        </div>
      </div>

      <WinModal isOpen={isGameWon} message={winMessage} onClose={closeModal} />
    </div>
  );
}

export default App;
