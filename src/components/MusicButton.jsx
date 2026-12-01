import { useEffect, useRef, useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';

export default function MusicButton() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(WEDDING_DATA.audioUrl);
    audio.loop = true;
    audio.volume = 0.6;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <div className="fixed bottom-[72px] right-[16px] z-[100] w-[52px] h-[52px]">
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        aria-pressed={isPlaying}
        className="relative w-full h-full rounded-full border-[1.5px] border-white/60 bg-[#1a1a1a] text-white cursor-pointer p-0 flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.28)] hover:scale-105 active:scale-95 transition-transform"
      >
        {isPlaying ? (
          <div className="flex items-center gap-[3px] h-[40%]" aria-hidden="true">
            {[0.5, 1, 0.7, 0.9].map((heightRatio, idx) => (
              <span
                key={idx}
                className="w-[3px] bg-white rounded-[2px] animate-mb-bar origin-center"
                style={{
                  height: `${heightRatio * 100}%`,
                  animationDuration: `${0.7 + idx * 0.13}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <svg width="42%" height="42%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M9 18V5l12-2v13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}
