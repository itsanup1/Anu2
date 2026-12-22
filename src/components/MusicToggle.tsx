import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const SESSION_KEY = 'anu_world_music_enabled';

// Soft felt-piano / music-box voicings in C major / F major7 (gentle, warm, non-intrusive)
const PROGRESSION: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 329.63], // G6
];

export const MusicToggle: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [wantsResume, setWantsResume] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef<number>(0);

  const playNote = useCallback((freq: number, startOffset: number, duration: number) => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.045, now + 0.14);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(master);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }, []);

  const scheduleBar = useCallback(() => {
    const chord = PROGRESSION[stepRef.current % PROGRESSION.length];
    stepRef.current += 1;

    // Gentle arpeggiated warm notes
    chord.forEach((freq, idx) => {
      playNote(freq, idx * 0.55, 3.4);
    });
  }, [playNote]);

  const stopAudio = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
    setIsPlaying(false);
  }, []);

  const startAudio = useCallback(async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
        const master = ctxRef.current.createGain();
        master.gain.setValueAtTime(0.0001, ctxRef.current.currentTime);
        master.connect(ctxRef.current.destination);
        masterGainRef.current = master;
      }

      if (ctxRef.current.state === 'suspended') {
        await ctxRef.current.resume();
      }

      if (masterGainRef.current) {
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.linearRampToValueAtTime(0.7, now + 0.6);
      }

      scheduleBar();
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      timerRef.current = window.setInterval(scheduleBar, 3800);
      setIsPlaying(true);
      setWantsResume(false);
    } catch {
      setIsPlaying(false);
    }
  }, [scheduleBar]);

  // If user enabled sound earlier in this session, resume gently on their next interaction (never autoplaying unprompted)
  useEffect(() => {
    if (!wantsResume) return;

    const resumeOnGesture = () => {
      startAudio();
      window.removeEventListener('pointerdown', resumeOnGesture);
    };

    window.addEventListener('pointerdown', resumeOnGesture, { once: true });
    return () => window.removeEventListener('pointerdown', resumeOnGesture);
  }, [wantsResume, startAudio]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  const toggle = () => {
    if (isPlaying) {
      stopAudio();
      try {
        sessionStorage.setItem(SESSION_KEY, 'false');
      } catch {
        // ignore storage errors
      }
    } else {
      startAudio();
      try {
        sessionStorage.setItem(SESSION_KEY, 'true');
      } catch {
        // ignore storage errors
      }
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isPlaying ? 'Pause soft background melody' : 'Play soft background melody'}
      aria-pressed={isPlaying}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#FFFCF7]/95 border border-[#57443F]/16 px-3.5 py-2 text-xs tracking-wide text-[#57443F] shadow-md transition-all duration-300 hover:border-[#80515B]/55 hover:-translate-y-0.5 cursor-pointer"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#80515B]" />
          <span className="hidden sm:inline">Soft melody</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-[#7C6862]" />
          <span className="hidden sm:inline">
            {wantsResume ? 'Resume melody' : 'Sound off'}
          </span>
        </>
      )}
    </button>
  );
};
