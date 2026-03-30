import { useState, useEffect, useCallback, useRef } from 'react';
import { TimerMode, TimerSettings, Statistics, DEFAULT_SETTINGS, DEFAULT_STATISTICS } from '../types';
import { useLocalStorage } from './useLocalStorage';

export function useTimer() {
  const [settings, setSettings] = useLocalStorage<TimerSettings>('pomodoro-settings', DEFAULT_SETTINGS);
  const [statistics, setStatistics] = useLocalStorage<Statistics>('pomodoro-statistics', DEFAULT_STATISTICS);
  
  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState(settings.focusDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const totalTime = useRef(settings.focusDuration * 60);
  
  // Refs pour le timer basé sur le temps réel
  const endTimeRef = useRef<number | null>(null);
  const timerCompletedWhileHiddenRef = useRef(false);
  const titleBlinkIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const getDuration = useCallback((timerMode: TimerMode) => {
    switch (timerMode) {
      case 'focus': return settings.focusDuration * 60;
      case 'shortBreak': return settings.shortBreakDuration * 60;
      case 'longBreak': return settings.longBreakDuration * 60;
    }
  }, [settings]);

  const progress = ((totalTime.current - timeLeft) / totalTime.current) * 100;

  const playNotificationSound = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
      }
      const ctx = audioContextRef.current;
      
      // Jouer une mélodie agréable
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.value = freq;
        oscillator.type = 'sine';
        
        const startTime = ctx.currentTime + i * 0.15;
        gainNode.gain.setValueAtTime(0.3, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + 0.3);
      });
    } catch (error) {
      console.warn('Could not play notification sound:', error);
    }
  }, []);

  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  const showNotification = useCallback((title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { 
        body, 
        icon: '🍅',
        requireInteraction: true, // La notification reste jusqu'à ce que l'utilisateur clique
        tag: 'pomodoro-timer' // Évite les notifications en double
      });
    }
  }, []);

  // Fonction pour faire clignoter le titre
  const startTitleBlink = useCallback((message: string) => {
    if (titleBlinkIntervalRef.current) return; // Déjà en train de clignoter
    
    const originalTitle = document.title;
    let isOriginal = true;
    
    titleBlinkIntervalRef.current = setInterval(() => {
      document.title = isOriginal ? `🔔 ${message}` : originalTitle;
      isOriginal = !isOriginal;
    }, 1000);
  }, []);

  const stopTitleBlink = useCallback(() => {
    if (titleBlinkIntervalRef.current) {
      clearInterval(titleBlinkIntervalRef.current);
      titleBlinkIntervalRef.current = null;
    }
  }, []);

  const updateStatistics = useCallback(() => {
    const today = new Date().toDateString();
    
    setStatistics(prev => {
      const isNewDay = prev.lastCompletedDate !== today;
      const newCompletedToday = isNewDay ? 1 : prev.completedToday + 1;
      
      // Calcul de la série
      let newStreak = prev.currentStreak;
      if (isNewDay) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (prev.lastCompletedDate === yesterday.toDateString()) {
          newStreak = prev.currentStreak + 1;
        } else if (prev.lastCompletedDate !== today) {
          newStreak = 1;
        }
      }
      
      return {
        completedToday: newCompletedToday,
        completedTotal: prev.completedTotal + 1,
        currentStreak: newStreak,
        bestStreak: Math.max(prev.bestStreak, newStreak),
        lastCompletedDate: today,
      };
    });
  }, [setStatistics]);

  const handleTimerComplete = useCallback(() => {
    const isPageHidden = document.visibilityState === 'hidden';
    
    // Si la page est visible, jouer le son immédiatement
    if (!isPageHidden) {
      playNotificationSound();
    } else {
      // Sinon, marquer qu'on doit jouer le son quand l'utilisateur revient
      timerCompletedWhileHiddenRef.current = true;
    }
    
    setIsRunning(false);
    endTimeRef.current = null;
    
    // Faire clignoter le titre si la page est cachée
    if (isPageHidden) {
      startTitleBlink(mode === 'focus' ? 'Pomodoro terminé !' : 'Pause terminée !');
    }
    
    if (mode === 'focus') {
      updateStatistics();
      const newSessionCount = sessionCount + 1;
      setSessionCount(newSessionCount);
      
      showNotification('🍅 Pomodoro terminé !', 'Bravo ! Il est temps de faire une pause.');
      
      // Après 4 pomodoros, pause longue
      if (newSessionCount % 4 === 0) {
        setMode('longBreak');
        const duration = getDuration('longBreak');
        setTimeLeft(duration);
        totalTime.current = duration;
        if (settings.autoStartBreaks) {
          setIsRunning(true);
          endTimeRef.current = Date.now() + duration * 1000;
        }
      } else {
        setMode('shortBreak');
        const duration = getDuration('shortBreak');
        setTimeLeft(duration);
        totalTime.current = duration;
        if (settings.autoStartBreaks) {
          setIsRunning(true);
          endTimeRef.current = Date.now() + duration * 1000;
        }
      }
    } else {
      showNotification('⏰ Pause terminée !', 'C\'est reparti pour un nouveau pomodoro !');
      setMode('focus');
      const duration = getDuration('focus');
      setTimeLeft(duration);
      totalTime.current = duration;
      if (settings.autoStartPomodoros) {
        setIsRunning(true);
        endTimeRef.current = Date.now() + duration * 1000;
      }
    }
  }, [mode, sessionCount, settings, getDuration, playNotificationSound, showNotification, updateStatistics, startTitleBlink]);

  // Timer basé sur le temps réel (fonctionne même en arrière-plan)
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      // Si on démarre et qu'il n'y a pas d'heure de fin, la définir
      if (endTimeRef.current === null) {
        endTimeRef.current = Date.now() + timeLeft * 1000;
      }

      const updateTimer = () => {
        if (endTimeRef.current === null) return;
        
        const remaining = Math.round((endTimeRef.current - Date.now()) / 1000);
        
        if (remaining <= 0) {
          setTimeLeft(0);
          handleTimerComplete();
        } else {
          setTimeLeft(remaining);
        }
      };

      // Mise à jour toutes les 100ms pour plus de précision
      interval = setInterval(updateTimer, 100);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, handleTimerComplete]);

  // Gestionnaire de visibilité - jouer le son et arrêter le clignotement quand l'utilisateur revient
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // L'utilisateur est revenu sur l'onglet
        stopTitleBlink();
        
        // Si le timer s'est terminé pendant son absence, jouer le son
        if (timerCompletedWhileHiddenRef.current) {
          timerCompletedWhileHiddenRef.current = false;
          playNotificationSound();
        }
        
        // Recalculer le temps restant si le timer est en cours
        if (isRunning && endTimeRef.current !== null) {
          const remaining = Math.round((endTimeRef.current - Date.now()) / 1000);
          if (remaining <= 0) {
            setTimeLeft(0);
            handleTimerComplete();
          } else {
            setTimeLeft(remaining);
          }
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isRunning, handleTimerComplete, playNotificationSound, stopTitleBlink]);

  // Mise à jour du titre de l'onglet
  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    const modeLabels = { focus: 'Focus', shortBreak: 'Pause', longBreak: 'Pause longue' };
    const emoji = mode === 'focus' ? '🍅' : '☕';
    document.title = `${emoji} ${timeString} - ${modeLabels[mode]} | FocusPomodoro`;
  }, [timeLeft, mode]);

  // Raccourcis clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          if (!isRunning) {
            // Démarrage
            endTimeRef.current = Date.now() + timeLeft * 1000;
          } else {
            // Pause
            endTimeRef.current = null;
          }
          setIsRunning(prev => !prev);
          break;
        case 'KeyR':
          if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            const duration = getDuration(mode);
            setTimeLeft(duration);
            totalTime.current = duration;
            setIsRunning(false);
            endTimeRef.current = null;
            stopTitleBlink();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, getDuration, isRunning, timeLeft, stopTitleBlink]);

  const changeMode = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    const duration = getDuration(newMode);
    setTimeLeft(duration);
    totalTime.current = duration;
    setIsRunning(false);
    endTimeRef.current = null;
    stopTitleBlink();
  }, [getDuration, stopTitleBlink]);

  const toggleTimer = useCallback(() => {
    if (!isRunning) {
      requestNotificationPermission();
      // Démarrage : définir l'heure de fin
      endTimeRef.current = Date.now() + timeLeft * 1000;
    } else {
      // Pause : effacer l'heure de fin
      endTimeRef.current = null;
    }
    setIsRunning(prev => !prev);
  }, [isRunning, requestNotificationPermission, timeLeft]);

  const resetTimer = useCallback(() => {
    const duration = getDuration(mode);
    setTimeLeft(duration);
    totalTime.current = duration;
    setIsRunning(false);
    endTimeRef.current = null;
    stopTitleBlink();
  }, [mode, getDuration, stopTitleBlink]);

  const updateSettings = useCallback((newSettings: Partial<TimerSettings>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      // Si on modifie la durée du mode actuel, on met à jour le timer
      if (!isRunning) {
        let newDuration = timeLeft;
        if (mode === 'focus' && newSettings.focusDuration) {
          newDuration = newSettings.focusDuration * 60;
        } else if (mode === 'shortBreak' && newSettings.shortBreakDuration) {
          newDuration = newSettings.shortBreakDuration * 60;
        } else if (mode === 'longBreak' && newSettings.longBreakDuration) {
          newDuration = newSettings.longBreakDuration * 60;
        }
        setTimeLeft(newDuration);
        totalTime.current = newDuration;
      }
      return updated;
    });
  }, [setSettings, isRunning, mode, timeLeft]);

  const skipSession = useCallback(() => {
    handleTimerComplete();
  }, [handleTimerComplete]);

  return {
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
  };
}
