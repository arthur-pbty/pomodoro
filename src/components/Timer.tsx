import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { TimerMode } from '../types';
import { CircularProgress } from './CircularProgress';

interface TimerProps {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
  progress: number;
  sessionCount: number;
  dailyGoal: number;
  completedToday: number;
  onModeChange: (mode: TimerMode) => void;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export function Timer({
  mode,
  timeLeft,
  isRunning,
  progress,
  sessionCount,
  dailyGoal,
  completedToday,
  onModeChange,
  onToggle,
  onReset,
  onSkip,
}: TimerProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const modes: { key: TimerMode; label: string; emoji: string }[] = [
    { key: 'focus', label: 'Focus', emoji: '🍅' },
    { key: 'shortBreak', label: 'Pause courte', emoji: '☕' },
    { key: 'longBreak', label: 'Pause longue', emoji: '🌴' },
  ];

  const getModeStyles = (key: TimerMode, isActive: boolean) => {
    const base = 'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200';
    if (!isActive) return `${base} text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700`;
    
    switch (key) {
      case 'focus': return `${base} bg-rose-500 text-white shadow-lg shadow-rose-500/25`;
      case 'shortBreak': return `${base} bg-emerald-500 text-white shadow-lg shadow-emerald-500/25`;
      case 'longBreak': return `${base} bg-indigo-500 text-white shadow-lg shadow-indigo-500/25`;
    }
  };

  const getButtonStyles = () => {
    switch (mode) {
      case 'focus': return 'bg-rose-500 hover:bg-rose-600 shadow-lg shadow-rose-500/30';
      case 'shortBreak': return 'bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/30';
      case 'longBreak': return 'bg-indigo-500 hover:bg-indigo-600 shadow-lg shadow-indigo-500/30';
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Mode selector */}
      <div className="flex gap-2 mb-8 p-1 bg-gray-100 dark:bg-gray-800 rounded-full">
        {modes.map(({ key, label, emoji }) => (
          <button
            key={key}
            onClick={() => onModeChange(key)}
            className={getModeStyles(key, mode === key)}
          >
            <span className="mr-1">{emoji}</span>
            {label}
          </button>
        ))}
      </div>

      {/* Circular Timer */}
      <CircularProgress progress={progress} mode={mode} size={300} strokeWidth={10}>
        <div className="text-center">
          <div className="text-6xl md:text-7xl font-bold font-mono text-gray-800 dark:text-white tracking-tight">
            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Session {(sessionCount % 4) + 1}/4
          </div>
        </div>
      </CircularProgress>

      {/* Daily progress */}
      <div className="mt-6 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <span>Objectif du jour :</span>
          <div className="flex gap-1">
            {Array.from({ length: dailyGoal }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all ${
                  i < completedToday 
                    ? 'bg-rose-500 scale-110' 
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>
          <span className="font-medium">{completedToday}/{dailyGoal}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={onReset}
          className="p-3 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          title="Réinitialiser (R)"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
        
        <button
          onClick={onToggle}
          className={`p-5 rounded-full text-white transition-all transform hover:scale-105 active:scale-95 ${getButtonStyles()}`}
          title={isRunning ? 'Pause (Espace)' : 'Démarrer (Espace)'}
        >
          {isRunning ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
        </button>
        
        <button
          onClick={onSkip}
          className="p-3 rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          title="Passer"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="mt-6 text-xs text-gray-400 dark:text-gray-500">
        <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">Espace</kbd> Play/Pause • 
        <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded ml-2">R</kbd> Reset
      </div>
    </div>
  );
}
