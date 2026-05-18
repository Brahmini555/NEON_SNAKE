import React from 'react';
import { useSnakeGame, GRID_SIZE } from '../hooks/useSnakeGame';

export function SnakeBoard() {
  const { snake, food, gameOver, score, isPlaying, resetGame } = useSnakeGame();

  const renderGrid = () => {
    const cells = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const isSnake = snake.some((segment) => segment.x === x && segment.y === y);
        const isHead = snake[0].x === x && snake[0].y === y;
        const isFood = food.x === x && food.y === y;

        cells.push(
          <div
            key={`${x}-${y}`}
            className={`w-full h-full transition-all duration-75 border-r border-b border-white/5 ${
              isHead
                ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee] z-10 relative border-transparent'
                : isSnake
                ? 'bg-cyan-400/60 z-10 relative border-transparent'
                : isFood
                ? 'bg-fuchsia-500 shadow-[0_0_15px_#d946ef] animate-pulse z-10 relative border-transparent'
                : 'bg-transparent'
            }`}
          />
        );
      }
    }
    return cells;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto sm:max-w-md md:max-w-lg lg:max-w-xl">
      <div className="w-full flex justify-between items-end mb-6 text-white">
        <div>
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">SCORE</h2>
          <p className="text-4xl md:text-6xl font-black text-cyan-400 tracking-tighter leading-none">{score.toString().padStart(4, '0')}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">STATUS</p>
          <p className={`text-xl font-black tracking-tighter leading-none ${isPlaying ? 'text-cyan-400' : gameOver ? 'text-red-500' : 'text-fuchsia-500'}`}>
            {isPlaying ? 'ACTIVE' : gameOver ? 'SYSTEM FAIL' : 'STANDBY'}
          </p>
        </div>
      </div>

      <div className="relative w-full aspect-square bg-black/80 border-4 border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div 
          className="w-full h-full grid" 
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {renderGrid()}
        </div>

        {(!isPlaying && !gameOver) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
            <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-6 tracking-tighter hover:scale-105 transition-transform glitch-subtle" data-text="NEON_SNAKE">
              NEON_SNAKE
            </h2>
            <button 
              onClick={resetGame}
              className="px-6 py-3 border-2 border-cyan-400 text-cyan-400 font-bold tracking-widest text-sm hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-all duration-300"
            >
              START GAME
            </button>
            <div className="mt-8 flex gap-4 text-[10px] font-mono text-gray-400">
              <span>[W][A][S][D] MOVE</span>
              <span>[SPACE] START / PAUSE</span>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-4 border-red-600/50 backdrop-blur-md">
            <h2 className="text-5xl font-black text-red-500 mb-2 tracking-tighter glitch-subtle" data-text="GAME OVER">
              GAME OVER
            </h2>
            <p className="text-fuchsia-500 mb-8 font-mono text-xl tracking-widest">FINAL SCORE: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-3 border-2 border-fuchsia-500 text-fuchsia-500 font-bold tracking-widest text-sm hover:bg-fuchsia-500 hover:text-black hover:shadow-[0_0_20px_rgba(217,70,239,0.6)] transition-all duration-300"
            >
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
