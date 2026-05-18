import React from 'react';
import { SnakeBoard } from './components/SnakeBoard';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="h-screen w-full bg-[#0a0a0c] text-white flex flex-col font-sans overflow-hidden border-4 border-[#1a1a1f] selection:bg-cyan-500 selection:text-black">
      
      {/* Header: Bold Identity */}
      <header className="h-20 border-b border-cyan-500/30 flex items-center justify-between px-4 sm:px-8 bg-black shrink-0 relative z-10">
        <div className="flex items-baseline gap-4">
          <h1 
            className="text-2xl sm:text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 glitch-subtle"
            data-text="NEON_SNAKE"
          >
            NEON_SNAKE
          </h1>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Center: Snake Board Wrapper */}
        <section className="flex-1 relative flex flex-col items-center justify-center bg-[#0d0d10] bg-[radial-gradient(#1a1a20_1px,transparent_1px)] [background-size:24px_24px] overflow-y-auto w-full">
          <div className="absolute top-8 left-8 border-l-2 border-fuchsia-500 pl-4 hidden xl:block">
            <p className="text-[10px] text-fuchsia-500 font-mono">GAME_MODE</p>
            <p className="text-2xl font-black">HYPER-DRIVE</p>
          </div>

          <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center py-6 px-4">
            <SnakeBoard />
          </div>
        </section>

      </main>

      {/* Footer: Player Controls */}
      <footer className="h-auto md:h-24 bg-black border-t border-fuchsia-500/30 px-4 sm:px-8 shrink-0 flex items-center">
        <MusicPlayer />
      </footer>
    </div>
  );
}

