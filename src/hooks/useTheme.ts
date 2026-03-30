import { useCallback, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

export type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>('pomodoro-theme', 'light');

  useEffect(() => {
    const root = window.document.documentElement;
    const body = window.document.body;
    
    // Remove previous theme classes
    root.classList.remove('light', 'dark');
    body.classList.remove('light', 'dark');
    
    // Add current theme class
    root.classList.add(theme);
    body.classList.add(theme);
    
    // Update background color immediately
    if (theme === 'dark') {
      root.style.colorScheme = 'dark';
      body.style.backgroundColor = '#111827';
    } else {
      root.style.colorScheme = 'light';
      body.style.backgroundColor = '#fdf2f8';
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, [setTheme]);

  return { theme, toggleTheme };
}
