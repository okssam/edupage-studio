import { create } from 'zustand';

interface ThemeStore {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
    setTheme: (t: 'light' | 'dark') => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
    theme: 'light',
    toggleTheme: () =>
        set((state) => {
            const next = state.theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', next);
            return { theme: next };
        }),
    setTheme: (t) => {
        document.documentElement.setAttribute('data-theme', t);
        set({ theme: t });
    },
}));
