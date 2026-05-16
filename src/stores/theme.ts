import { atom } from 'nanostores';

const getInitialTheme = () => {
  // Check localStorage for saved preference
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('theme-mode');
    if (saved) {
      return saved === 'dark';
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
};

export const isDarkMode = atom<boolean>(getInitialTheme());

// Persist theme preference
export function setTheme(isDark: boolean) {
  isDarkMode.set(isDark);
  if (typeof window !== 'undefined') {
    localStorage.setItem('theme-mode', isDark ? 'dark' : 'light');
  }
}
