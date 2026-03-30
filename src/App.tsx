import { useState } from 'react';
import { Header } from './components/Header';
import { Timer } from './components/Timer';
import { AmbientSound } from './components/AmbientSound';
import { TodoList } from './components/TodoList';
import { Statistics } from './components/Statistics';
import { Settings } from './components/Settings';
import { useTimer } from './hooks/useTimer';
import { useAmbientSound } from './hooks/useAmbientSound';
import { useTodos } from './hooks/useTodos';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);
  
  const {
    mode,
    timeLeft,
    isRunning,
    progress,
    sessionCount,
    settings,
    statistics,
    changeMode,
    toggleTimer,
    resetTimer,
    updateSettings,
    skipSession,
  } = useTimer();

  const {
    currentSound,
    volume,
    isPlaying,
    playSound,
    changeVolume,
    toggleSound,
  } = useAmbientSound();

  const {
    todos,
    completedCount,
    activeCount,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    incrementPomodoro,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-rose-50/30 to-indigo-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-6xl">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        <main className="py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Timer Section */}
            <div className="lg:col-span-2">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700">
                <Timer
                  mode={mode}
                  timeLeft={timeLeft}
                  isRunning={isRunning}
                  progress={progress}
                  sessionCount={sessionCount}
                  dailyGoal={settings.dailyGoal}
                  completedToday={statistics.completedToday}
                  onModeChange={changeMode}
                  onToggle={toggleTimer}
                  onReset={resetTimer}
                  onSkip={skipSession}
                />
              </div>

              {/* Ambient Sound - Below Timer on Desktop */}
              <div className="mt-6">
                <AmbientSound
                  currentSound={currentSound}
                  volume={volume}
                  isPlaying={isPlaying}
                  onSoundChange={playSound}
                  onVolumeChange={changeVolume}
                  onToggle={toggleSound}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Statistics 
                statistics={statistics} 
                dailyGoal={settings.dailyGoal}
              />
              
              <TodoList
                todos={todos}
                completedCount={completedCount}
                activeCount={activeCount}
                onAdd={addTodo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onClearCompleted={clearCompleted}
                onIncrementPomodoro={incrementPomodoro}
              />
            </div>
          </div>

          {/* Tips Section */}
          <div className="mt-12 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              💡 Conseils pour la technique Pomodoro
            </h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Restez concentré</p>
                  <p>Évitez toute distraction pendant les sessions de focus</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">☕</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Prenez de vraies pauses</p>
                  <p>Éloignez-vous de l'écran, étirez-vous, hydratez-vous</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">📝</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Planifiez vos tâches</p>
                  <p>Divisez les gros projets en petites tâches gérables</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center py-8 text-sm text-gray-400 dark:text-gray-500">
            <p>
              Créé avec ❤️ pour améliorer votre productivité
            </p>
            <p className="mt-1">
              © 2024 FocusPomodoro — Projet Portfolio
            </p>
          </footer>
        </main>
      </div>

      <Settings
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
      />
    </div>
  );
}
