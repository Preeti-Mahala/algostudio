import { create } from 'zustand';

interface ThemeState {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (val: boolean) => void;
}

const getInitialTheme = (): boolean => {
  if (typeof window === 'undefined') return true;
  const saved = localStorage.getItem('algoverse-theme');
  if (saved !== null) {
    return saved === 'dark';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

export const useThemeStore = create<ThemeState>((set) => {
  const initialDark = getInitialTheme();
  
  if (typeof window !== 'undefined') {
    if (initialDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  return {
    isDarkMode: initialDark,
    toggleDarkMode: () =>
      set((state) => {
        const next = !state.isDarkMode;
        if (next) {
          document.documentElement.classList.add('dark');
          localStorage.setItem('algoverse-theme', 'dark');
        } else {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('algoverse-theme', 'light');
        }
        return { isDarkMode: next };
      }),
    setDarkMode: (val: boolean) => {
      if (val) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('algoverse-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('algoverse-theme', 'light');
      }
      set({ isDarkMode: val });
    },
  };
});
