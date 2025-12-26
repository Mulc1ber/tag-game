import React from "react";
import type {
  ControlPanelProps,
  Difficulty,
  GameMode,
} from "../../types/types";

export const ControlPanel: React.FC<ControlPanelProps> = ({
  gameMode,
  onModeChange,
  onDifficultyChange,
  onImageUpload,
  onNewGame,
}) => {
  const handleModeSwitch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const mode: GameMode = e.target.checked ? "image" : "numbers";
    onModeChange(mode);
  };

  const handleDifficultyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const difficulty = e.target.value as Difficulty;
    onDifficultyChange(difficulty);
  };

  return (
    <div className="control-panel">
      <div className="switch-container">
        <span>Числа</span>
        <label className="switch">
          <input
            type="checkbox"
            checked={gameMode === "image"}
            onChange={handleModeSwitch}
          />
          <span className="slider"></span>
        </label>
        <span>Картинка</span>
      </div>

      <div className="difficulty-select">
        <select onChange={handleDifficultyChange}>
          <option value="easy">Низкая (3x3)</option>
          <option value="medium" selected>
            Средняя (4x4)
          </option>
          <option value="hard">Высокая (5x5)</option>
        </select>
      </div>

      <div className="image-upload">
        <input
          type="file"
          id="imageInput"
          accept="image/*"
          onChange={onImageUpload}
        />
      </div>

      <button id="btnNewGame" onClick={onNewGame}>
        Новая игра
      </button>
    </div>
  );
};
