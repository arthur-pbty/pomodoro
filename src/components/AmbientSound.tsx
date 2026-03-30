import React from 'react';
import { Volume2, VolumeX, CloudRain, Coffee, Radio, Trees, Waves } from 'lucide-react';
import { SoundType } from '../hooks/useAmbientSound';

interface AmbientSoundProps {
  currentSound: SoundType;
  volume: number;
  isPlaying: boolean;
  onSoundChange: (sound: SoundType) => void;
  onVolumeChange: (volume: number) => void;
  onToggle: () => void;
}

export function AmbientSound({
  currentSound,
  volume,
  isPlaying,
  onSoundChange,
  onVolumeChange,
  onToggle,
}: AmbientSoundProps) {
  const sounds: { key: SoundType; label: string; icon: React.ReactNode }[] = [
    { key: 'none', label: 'Aucun', icon: <VolumeX className="w-5 h-5" /> },
    { key: 'rain', label: 'Pluie', icon: <CloudRain className="w-5 h-5" /> },
    { key: 'cafe', label: 'Café', icon: <Coffee className="w-5 h-5" /> },
    { key: 'whitenoise', label: 'Bruit blanc', icon: <Radio className="w-5 h-5" /> },
    { key: 'forest', label: 'Forêt', icon: <Trees className="w-5 h-5" /> },
    { key: 'ocean', label: 'Océan', icon: <Waves className="w-5 h-5" /> },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-indigo-500" />
          Ambiance sonore
        </h3>
        {currentSound !== 'none' && (
          <button
            onClick={onToggle}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
              isPlaying
                ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
            }`}
          >
            {isPlaying ? '🔊 En cours' : '🔇 Muet'}
          </button>
        )}
      </div>

      {/* Sound selector */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {sounds.map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => onSoundChange(key)}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
              currentSound === key
                ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400 ring-2 ring-indigo-500'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
            }`}
          >
            {icon}
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* Volume slider */}
      <div className="flex items-center gap-3">
        <VolumeX className="w-4 h-4 text-gray-400" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 
            [&::-webkit-slider-thumb]:bg-indigo-500 [&::-webkit-slider-thumb]:rounded-full 
            [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:hover:scale-110"
          disabled={currentSound === 'none'}
        />
        <Volume2 className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-500 dark:text-gray-400 w-12 text-right">
          {Math.round(volume * 100)}%
        </span>
      </div>
    </div>
  );
}
