import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-4 md:p-8 relative bg-black font-mono select-none">
      <div className="static-overlay" />
      <div className="crt-lines" />

      <div className="w-full text-center mb-8 z-10 pt-4">
        <h1 className="text-5xl md:text-7xl mb-4 text-white font-bold glitch-text uppercase" data-text="SYS_OVERRIDE">
          SYS_OVERRIDE
        </h1>
        
        <div className="mt-4 px-8 py-2 sharp-border inline-block bg-black">
           <p className="text-3xl text-[#00ffff] uppercase">
             DATA_YIELD: <span className="text-[#ff00ff]">{score}</span>
           </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center z-10 w-full max-w-4xl mx-auto">
        <div className="p-2 border-4 border-[#ff00ff] shadow-[8px_8px_0_#00ffff] bg-black relative">
          <div className="absolute -top-5 -left-4 bg-[#00ffff] text-black px-3 py-1 font-bold text-xl uppercase sharp-border">
            EXE_SNAKE.BIN
          </div>
          <div className="pt-4">
            <SnakeGame onScoreChange={setScore} />
          </div>
        </div>
        <p className="mt-8 text-[#00ffff] text-xl animate-pulse bg-black px-4 py-1 uppercase">AWAITING_INPUT: [W,A,S,D] OR [ARROWS]</p>
      </div>

      <div className="z-10 w-full mt-10 flex justify-center">
        <MusicPlayer />
      </div>
    </div>
  );
}
