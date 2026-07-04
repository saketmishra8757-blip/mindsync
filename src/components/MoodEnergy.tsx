import { Smile, Meh, Frown, Flame, Activity } from 'lucide-react';
import { Mood } from '../types';
import { cn } from '../lib/utils';

interface MoodEnergyProps {
  moods: Mood[];
  onAddMood: (mood: Mood) => void;
  energyLevel: number;
  setEnergyLevel: (level: number) => void;
}

export default function MoodEnergy({ moods, onAddMood, energyLevel, setEnergyLevel }: MoodEnergyProps) {
  const MOOD_OPTIONS: { type: Mood; emoji: string; icon: any; color: string }[] = [
    { type: 'Happy', emoji: '😊', icon: Smile, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20' },
    { type: 'Neutral', emoji: '😐', icon: Meh, color: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20 hover:bg-blue-100 dark:hover:bg-blue-500/20' },
    { type: 'Stressed', emoji: '😫', icon: Frown, color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20 hover:bg-amber-100 dark:hover:bg-amber-500/20' },
    { type: 'Exhausted', emoji: '🥵', icon: Flame, color: 'text-rose-500 bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20 hover:bg-rose-100 dark:hover:bg-rose-500/20' },
  ];

  const currentMood = moods.length > 0 ? moods[moods.length - 1] : null;

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/40 dark:border-slate-700 p-6 rounded-3xl shadow-xl space-y-8">
      
      {/* Mood Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Smile className="w-5 h-5 text-fuchsia-500" />
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">How are you feeling?</h2>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          {MOOD_OPTIONS.map((option) => (
            <button
              key={option.type}
              onClick={() => onAddMood(option.type)}
              className={cn(
                "flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-200",
                option.color,
                currentMood === option.type ? "ring-2 ring-fuchsia-500 ring-offset-2 dark:ring-offset-slate-900 scale-105" : "hover:scale-105"
              )}
            >
              <span className="text-2xl mb-1">{option.emoji}</span>
              <span className="text-[10px] font-medium uppercase tracking-wider hidden sm:block">{option.type}</span>
            </button>
          ))}
        </div>
        
        {moods.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1">
            {moods.map((m, i) => (
              <span key={i} className="text-sm opacity-50" title={m}>
                {MOOD_OPTIONS.find(o => o.type === m)?.emoji}
              </span>
            ))}
          </div>
        )}
      </div>

      <hr className="border-slate-200 dark:border-slate-700" />

      {/* Energy Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-rose-500" />
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Energy Level</h2>
          </div>
          <span className="text-sm font-bold text-rose-500">{energyLevel}%</span>
        </div>
        
        <input
          type="range"
          min="0"
          max="100"
          value={energyLevel}
          onChange={(e) => setEnergyLevel(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500"
        />
        <div className="flex justify-between mt-2 text-xs font-medium text-slate-400">
          <span>Drained</span>
          <span>Charged</span>
        </div>
      </div>
    </div>
  );
}
