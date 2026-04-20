import React, { useState, useRef, useEffect } from 'react';

export const SONGS = [
  { id: 1, title: "SECTOR_1_ABYSS", artist: "LOGIC_BOMB", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "CORE_DUMP", artist: "MEM_LEAK", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
  { id: 3, title: "NULL_POINTER", artist: "SYS_ERR", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
];

export function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.log('Audio_Err:', e));
    }
  }, [currentSongIndex, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % SONGS.length);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const song = SONGS[currentSongIndex];

  return (
    <div className="w-full max-w-xl mx-auto bg-black border-4 border-[#00ffff] sharp-border p-6 mb-4 relative mt-6">
      <div className="absolute -top-6 -right-5 bg-[#ff00ff] text-black px-3 py-1 font-bold text-xl uppercase sharp-border">
        AUDIO_SYST.DLL
      </div>
      
      <audio
        ref={audioRef}
        src={song.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="flex flex-col gap-4 pt-2">
        <div className="border-b-4 border-dashed border-[#ff00ff] pb-4 mb-2 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-white glitch-text mb-2 uppercase" data-text={song.title}>{song.title}</h2>
            <p className="text-[#00ffff] text-xl uppercase">SRC_UID: {song.artist}</p>
          </div>
          <div className="flex gap-2 h-10 items-end">
            {isPlaying ? [1,2,3,4].map((i) => (
              <div 
                key={i} 
                className="w-3 bg-[#00ffff]"
                style={{ 
                  height: `${Math.random() * 100}%`,
                  animation: `static-shift ${0.2 + Math.random() * 0.3}s steps(3) infinite alternate`
                }}
              />
            )) : <div className="text-[#ff00ff] text-2xl font-bold uppercase">[IDLE]</div>}
          </div>
        </div>

        <div className="flex items-center gap-4 text-2xl text-[#00ffff]">
          <span>{formatTime(currentTime)}</span>
          <div className="flex-1 h-6 bg-[#111] border-2 border-[#ff00ff] relative overflow-hidden">
            <div 
              className="h-full bg-[#ff00ff]"
              style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
            />
          </div>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-4 text-2xl">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="hover:text-[#ff00ff] hover:bg-black px-1 uppercase"
            >
              {isMuted || volume === 0 ? '[MUTED]' : '[VOL]'}
            </button>
            <div className="relative w-24 sm:w-32 h-6 border-2 border-[#00ffff] bg-[#111] flex">
              <div className="h-full bg-[#00ffff] opacity-50" style={{ width: `${isMuted ? 0 : volume * 100}%`}}></div>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05" 
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-6">
            <button onClick={handlePrev} className="text-3xl text-[#00ffff] hover:bg-[#00ffff] hover:text-black px-3 py-1">{"[<]"}</button>
            <button onClick={togglePlay} className="text-3xl text-black bg-[#ff00ff] border-4 border-[#ff00ff] px-4 py-2 hover:bg-black hover:text-[#ff00ff] shadow-[4px_4px_0_#00ffff] active:translate-y-1 active:translate-x-1 active:shadow-none uppercase transition-none">
              {isPlaying ? 'PAUSE' : 'EXECUTE'}
            </button>
            <button onClick={handleNext} className="text-3xl text-[#00ffff] hover:bg-[#00ffff] hover:text-black px-3 py-1">{"[>]"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
