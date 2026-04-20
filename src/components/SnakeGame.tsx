import React, { useEffect, useRef, useState, useCallback } from 'react';

const TILE_COUNT = 20;

export function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  
  const snakeRef = useRef<{x: number, y: number}[]>([{ x: 10, y: 10 }]);
  const velocityRef = useRef<{dx: number, dy: number}>({ dx: 0, dy: -1 });
  const foodRef = useRef<{x: number, y: number}>({ x: 5, y: 5 });
  const scoreRef = useRef(0);
  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const resetGame = () => {
    snakeRef.current = [{ x: 10, y: 10 }];
    velocityRef.current = { dx: 0, dy: -1 };
    placeFood();
    scoreRef.current = 0;
    onScoreChange(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  const placeFood = () => {
    foodRef.current = {
      x: Math.floor(Math.random() * TILE_COUNT),
      y: Math.floor(Math.random() * TILE_COUNT)
    };
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (velocityRef.current.dy === 1) return;
        velocityRef.current = { dx: 0, dy: -1 };
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (velocityRef.current.dy === -1) return;
        velocityRef.current = { dx: 0, dy: 1 };
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (velocityRef.current.dx === 1) return;
        velocityRef.current = { dx: -1, dy: 0 };
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (velocityRef.current.dx === -1) return;
        velocityRef.current = { dx: 1, dy: 0 };
        break;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const gameLoop = (time: number) => {
    if (!isPlaying || gameOver) return;

    if (time - lastTimeRef.current > 100) {
      update();
      lastTimeRef.current = time;
    }
    
    draw();
    animationRef.current = requestAnimationFrame(gameLoop);
  };

  const update = () => {
    const head = { ...snakeRef.current[0] };
    const velocity = velocityRef.current;

    head.x += velocity.dx;
    head.y += velocity.dy;

    if (head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT) {
      handleGameOver();
      return;
    }

    for (let i = 0; i < snakeRef.current.length; i++) {
        if (head.x === snakeRef.current[i].x && head.y === snakeRef.current[i].y) {
            handleGameOver();
            return;
        }
    }

    snakeRef.current.unshift(head);

    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      scoreRef.current += 10;
      onScoreChange(scoreRef.current);
      placeFood();
    } else {
      snakeRef.current.pop();
    }
  };

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const tileSize = width / TILE_COUNT;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    snakeRef.current.forEach((part, index) => {
      ctx.fillStyle = index === 0 ? '#ffffff' : '#00ffff';
      ctx.fillRect(part.x * tileSize, part.y * tileSize, tileSize - 1, tileSize - 1);
    });

    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(foodRef.current.x * tileSize, foodRef.current.y * tileSize, tileSize - 1, tileSize - 1);
  };

  const handleGameOver = () => {
    setIsPlaying(false);
    setGameOver(true);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };

  useEffect(() => {
    if (isPlaying && !gameOver) {
      animationRef.current = requestAnimationFrame(gameLoop);
    }
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying, gameOver]);

  useEffect(() => {
    if (!isPlaying && !gameOver) {
        draw();
    }
  }, []);

  return (
    <div className="relative group flex items-center justify-center">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="border-2 border-[#ff00ff] bg-black w-[400px] max-w-full aspect-square"
      />
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
           <div className="text-center p-6 border-4 border-[#ff00ff] bg-black shadow-[8px_8px_0_#00ffff]">
             {gameOver && <p className="text-white font-bold text-4xl mb-6 glitch-text uppercase" data-text="FATAL_ERR">FATAL_ERR</p>}
             <button
               className="sharp-button text-2xl px-6 py-2 bg-black text-[#00ffff] uppercase"
               onClick={resetGame}
             >
               {gameOver ? 'SYS.REBOOT()' : 'INIT_SEQ()'}
             </button>
           </div>
        </div>
      )}
    </div>
  );
}
