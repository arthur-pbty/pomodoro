export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export type Priority = 'low' | 'medium' | 'high';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  pomodorosSpent: number;
  createdAt: number;
}

export interface TimerSettings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  dailyGoal: number;
}

export interface Statistics {
  completedToday: number;
  completedTotal: number;
  currentStreak: number;
  bestStreak: number;
  lastCompletedDate: string | null;
}

export const DEFAULT_SETTINGS: TimerSettings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  dailyGoal: 8,
};

export const DEFAULT_STATISTICS: Statistics = {
  completedToday: 0,
  completedTotal: 0,
  currentStreak: 0,
  bestStreak: 0,
  lastCompletedDate: null,
};
