import { useState, useEffect, useCallback } from 'react';

export type Point = { x: number; y: number };
export const GRID_SIZE = 25;
const INITIAL_SNAKE = [{ x: 12, y: 12 }, { x: 12, y: 13 }, { x: 12, y: 14 }];
const INITIAL_SPEED = 120;
const MIN_SPEED = 50;

export function useSnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 0, y: -1 });
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const spawnFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Ensure food doesn't spawn on the snake
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setFood(spawnFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setIsPlaying(true);
  }, [spawnFood]);

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const moveSnake = () => {
      setSnake((prev) => {
        const head = prev[0];
        const newDirection = nextDirection;
        setDirection(newDirection);
        
        const newHead = { x: head.x + newDirection.x, y: head.y + newDirection.y };

        // Wall Collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          setIsPlaying(false);
          return prev;
        }

        // Self Collision
        if (prev.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          setIsPlaying(false);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Food Collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + Math.floor(1000 / INITIAL_SPEED));
          setFood(spawnFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const currentSpeed = Math.max(MIN_SPEED, INITIAL_SPEED - score * 1.5);
    const intervalId = setInterval(moveSnake, currentSpeed);
    return () => clearInterval(intervalId);
  }, [food, isPlaying, gameOver, nextDirection, score, spawnFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling only for game keys when game is active or to start the game
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && !isPlaying) {
         resetGame();
         return;
      }

      setNextDirection((prev) => {
        if ((e.key === 'ArrowUp' || e.key === 'w') && direction.y !== 1) return { x: 0, y: -1 };
        if ((e.key === 'ArrowDown' || e.key === 's') && direction.y !== -1) return { x: 0, y: 1 };
        if ((e.key === 'ArrowLeft' || e.key === 'a') && direction.x !== 1) return { x: -1, y: 0 };
        if ((e.key === 'ArrowRight' || e.key === 'd') && direction.x !== -1) return { x: 1, y: 0 };
        return prev;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isPlaying, resetGame]);

  return { snake, food, gameOver, score, isPlaying, resetGame };
}
