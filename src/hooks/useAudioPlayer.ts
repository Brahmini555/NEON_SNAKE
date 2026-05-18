import { useState, useEffect, useRef, useCallback } from 'react';

export interface Track {
  id: string;
  title: string;
  url: string;
  artist: string;
}

const TRACKS: Track[] = [
  {
    id: 'track_1',
    title: 'SYS//OVERRIDE.WAV',
    artist: 'AI_CORE_01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 'track_2',
    title: 'VOID_PROTOCOL.EXE',
    artist: 'NEURAL_NET_V2',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  },
  {
    id: 'track_3',
    title: 'GHOST_MACHINE.FLAC',
    artist: 'STATIC_ENTITY',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'
  }
];

export function useAudioPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(TRACKS[currentTrackIndex].url);
    audioRef.current.volume = 0.3; // keep it a bit subtle
    
    const audio = audioRef.current;

    const updateProgress = () => {
      setProgress(audio.currentTime);
    };

    const updateDuration = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      skipForward();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    if (isPlaying) {
      audio.play().catch(console.error);
    }

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, [currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const togglePlay = useCallback(() => setIsPlaying(prev => !prev), []);

  const skipForward = useCallback(() => {
    setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  }, []);

  const skipBackward = useCallback(() => {
    setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  }, []);

  return {
    currentTrack: TRACKS[currentTrackIndex],
    isPlaying,
    progress,
    duration,
    togglePlay,
    skipForward,
    skipBackward
  };
}
