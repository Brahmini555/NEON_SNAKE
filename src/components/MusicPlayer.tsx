import React from 'react';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { Play, Pause, SkipForward, SkipBack, Radio } from 'lucide-react';

function formatTime(seconds: number) {
  if (isNaN(seconds)) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function MusicPlayer() {
  const { currentTrack, isPlaying, progress, duration, togglePlay, skipForward, skipBackward } = useAudioPlayer();

  return (
    <div className="w-full h-full flex flex-col md:flex-row items-center justify-between gap-6 py-4 md:py-0 text-white">
      
      {/* Left side: Track Info */}
      <div className="flex items-center gap-6 w-full md:w-1/3 object-contain">
        <div className="w-12 h-12 shrink-0 bg-white/5 border border-white/10 rounded flex items-center justify-center overflow-hidden">
           <div className={`w-full h-full bg-gradient-to-br from-cyan-500 to-fuchsia-600 opacity-50 ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}></div>
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-bold tracking-tight truncate">{currentTrack.title}</h4>
          <p className="text-xs text-gray-400 font-mono truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Center: Controls & Progress */}
      <div className="flex flex-col items-center gap-2 w-full md:w-1/3">
        <div className="flex items-center gap-8">
          <button onClick={skipBackward} className="text-gray-400 hover:text-white transition-colors">
            <SkipBack className="w-5 h-5 fill-current"/>
          </button>
          <button 
            onClick={togglePlay}
            className="w-12 h-12 shrink-0 bg-white text-black rounded-full flex items-center justify-center hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            )}
          </button>
          <button onClick={skipForward} className="text-gray-400 hover:text-white transition-colors">
            <SkipForward className="w-5 h-5 fill-current"/>
          </button>
        </div>
        
        <div className="w-full max-w-xs flex items-center gap-3 text-[10px] font-mono">
          <span className="text-cyan-400 w-8 text-right">{formatTime(progress)}</span>
          <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="bg-cyan-400 h-full transition-all duration-300" 
              style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }}
            ></div>
          </div>
          <span className="text-gray-600 w-8">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right side: Extras */}
      <div className="hidden md:flex w-1/3 justify-end items-center gap-4">
        <div className="flex items-center gap-3">
          <Radio className="w-4 h-4 text-gray-500" />
          <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="bg-white h-full w-[70%]"></div>
          </div>
        </div>
        <button className="text-[10px] font-bold border border-white/20 px-3 py-1 rounded hover:bg-white hover:text-black transition-colors">
          VISUALIZER
        </button>
      </div>
      
    </div>
  );
}
