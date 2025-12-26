import React from "react";
import type { GameBoardProps } from "../../types/types";

export const GameBoard: React.FC<GameBoardProps> = ({
  tiles,
  gridSize,
  gameMode,
  gameImage,
  onTileClick,
}) => {
  const tileSize = 400 / gridSize;

  const getFontSize = () => {
    if (gridSize === 5) return "1.5em";
    if (gridSize === 3) return "2.5em";
    return "2em";
  };

  const getBackgroundPosition = (value: number) => {
    const row = Math.floor((value - 1) / gridSize);
    const col = (value - 1) % gridSize;
    return {
      backgroundPosition: `${-col * tileSize}px ${-row * tileSize}px`,
    };
  };

  return (
    <div className={`board grid-${gridSize}`}>
      {tiles.map((tile, index) => (
        <div
          key={tile.id ?? `empty-${index}`}
          className={`tile ${tile.isEmpty ? "empty" : ""}`}
          style={{
            fontSize: getFontSize(),
            ...(gameMode === "image" && gameImage && tile.value
              ? {
                  backgroundImage: `url(${gameImage})`,
                  backgroundSize: `${gridSize * 100}%`,
                  ...getBackgroundPosition(tile.value),
                }
              : {}),
          }}
          onClick={() => onTileClick(index)}
        >
          {gameMode === "numbers" && tile.value}
        </div>
      ))}
    </div>
  );
};
