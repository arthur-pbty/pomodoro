import { Settings as SettingsIcon, X, Clock, Target, Zap } from 'lucide-react';
import { TimerSettings } from '../types';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TimerSettings;
  onUpdateSettings: (settings: Partial<TimerSettings>) => void;
}

export function Settings({ isOpen, onClose, settings, onUpdateSettings }: SettingsProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-indigo-500" />
            Paramètres
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Timer durations */}
          <div>
            <h3 className="font-medium text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-rose-500" />
              Durées (en minutes)
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                  🍅 Focus
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.focusDuration}
                  onChange={(e) => onUpdateSettings({ focusDuration: parseInt(e.target.value) || 25 })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                  ☕ Pause courte
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={settings.shortBreakDuration}
                  onChange={(e) => onUpdateSettings({ shortBreakDuration: parseInt(e.target.value) || 5 })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                  🌴 Pause longue
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.longBreakDuration}
                  onChange={(e) => onUpdateSettings({ longBreakDuration: parseInt(e.target.value) || 15 })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
          </div>

          {/* Daily goal */}
          <div>
            <h3 className="font-medium text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-500" />
              Objectif quotidien
            </h3>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="16"
                value={settings.dailyGoal}
                onChange={(e) => onUpdateSettings({ dailyGoal: parseInt(e.target.value) })}
                className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 
                  [&::-webkit-slider-thumb]:bg-emerald-500 [&::-webkit-slider-thumb]:rounded-full"
              />
              <span className="w-16 text-center font-medium text-gray-800 dark:text-white">
                {settings.dailyGoal} 🍅
              </span>
            </div>
          </div>

          {/* Auto-start options */}
          <div>
            <h3 className="font-medium text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              Automatisation
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl cursor-pointer">
                <span className="text-gray-700 dark:text-gray-300">Démarrer les pauses automatiquement</span>
                <input
                  type="checkbox"
                  checked={settings.autoStartBreaks}
                  onChange={(e) => onUpdateSettings({ autoStartBreaks: e.target.checked })}
                  className="w-5 h-5 rounded text-rose-500 focus:ring-rose-500 cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl cursor-pointer">
                <span className="text-gray-700 dark:text-gray-300">Démarrer les pomodoros automatiquement</span>
                <input
                  type="checkbox"
                  checked={settings.autoStartPomodoros}
                  onChange={(e) => onUpdateSettings({ autoStartPomodoros: e.target.checked })}
                  className="w-5 h-5 rounded text-rose-500 focus:ring-rose-500 cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={onClose}
            className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-xl transition-all"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
