import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { cn } from '../lib/utils';

interface PomodoroTimerProps {
  onSessionComplete: (minutes: number) => void;
}

export default function PomodoroTimer({ onSessionComplete }: PomodoroTimerProps) {
  const FOCUS_MINUTES = 25;
  const BREAK_MINUTES = 5;

  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [timeLeft, setTimeLeft] = useState(FOCUS_MINUTES * 60);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Timer finished
      playAlertSound();
      if (mode === 'focus') {
        onSessionComplete(FOCUS_MINUTES);
        setMode('break');
        setTimeLeft(BREAK_MINUTES * 60);
      } else {
        setMode('focus');
        setTimeLeft(FOCUS_MINUTES * 60);
      }
      setIsActive(false);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, mode, onSessionComplete]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setMode('focus');
    setTimeLeft(FOCUS_MINUTES * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const playAlertSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // A4
      oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.error("Audio play failed", e);
    }
  };

  const progress = mode === 'focus' 
    ? ((FOCUS_MINUTES * 60 - timeLeft) / (FOCUS_MINUTES * 60)) * 100
    : ((BREAK_MINUTES * 60 - timeLeft) / (BREAK_MINUTES * 60)) * 100;

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/40 dark:border-slate-700 p-6 rounded-3xl shadow-xl flex flex-col items-center relative overflow-hidden transition-all duration-500">
      <div 
        className={cn(
          "absolute top-0 left-0 h-1 transition-all duration-1000",
          mode === 'focus' ? "bg-rose-500" : "bg-teal-500"
        )}
        style={{ width: `${progress}%` }}
      />
      
      <div className="flex items-center gap-2 mb-6">
        {mode === 'focus' ? (
          <Brain className="w-5 h-5 text-rose-500" />
        ) : (
          <Coffee className="w-5 h-5 text-teal-500" />
        )}
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          {mode === 'focus' ? 'Focus Session' : 'Short Break'}
        </h2>
      </div>

      <div className="text-6xl font-bold font-mono tracking-tighter text-slate-900 dark:text-white mb-8 drop-shadow-sm">
        {formatTime(timeLeft)}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTimer}
          className={cn(
            "flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg transition-transform hover:scale-105 active:scale-95",
            isActive 
              ? "bg-rose-500 hover:bg-rose-600 shadow-rose-500/30" 
              : "bg-rose-600 hover:bg-rose-700 shadow-rose-600/30"
          )}
        >
          {isActive ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </button>
        
        <button
          onClick={resetTimer}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
