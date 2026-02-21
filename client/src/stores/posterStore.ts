import { create } from 'zustand';
import type { PosterCard } from '../../../shared/types';

interface PosterStore {
    posters: PosterCard[];
    isGenerating: boolean;
    generatingCard: number | null;
    error: string | null;
    selectedCards: number[];
    setPosters: (posters: PosterCard[]) => void;
    updatePoster: (cardNumber: number, data: Partial<PosterCard>) => void;
    setGenerating: (v: boolean, card?: number) => void;
    setError: (e: string | null) => void;
    toggleSelect: (cardNumber: number) => void;
    selectAll: () => void;
    clearSelection: () => void;
    reset: () => void;
}

export const usePosterStore = create<PosterStore>((set, get) => ({
    posters: [],
    isGenerating: false,
    generatingCard: null,
    error: null,
    selectedCards: [],

    setPosters: (posters) => set({ posters }),
    updatePoster: (cardNumber, data) =>
        set((state) => ({
            posters: state.posters.map((p) =>
                p.cardNumber === cardNumber ? { ...p, ...data } : p
            ),
        })),

    setGenerating: (v, card = null) =>
        set({ isGenerating: v, generatingCard: card }),

    setError: (e) => set({ error: e }),

    toggleSelect: (cardNumber) =>
        set((state) => ({
            selectedCards: state.selectedCards.includes(cardNumber)
                ? state.selectedCards.filter((n) => n !== cardNumber)
                : [...state.selectedCards, cardNumber],
        })),

    selectAll: () =>
        set((state) => ({
            selectedCards: state.posters.map((p) => p.cardNumber),
        })),

    clearSelection: () => set({ selectedCards: [] }),

    reset: () => set({ posters: [], isGenerating: false, generatingCard: null, error: null, selectedCards: [] }),
}));
