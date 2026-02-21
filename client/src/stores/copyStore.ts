import { create } from 'zustand';
import type { CardCopy } from '../../../shared/types';

interface CopyStore {
    cards: CardCopy[];
    isGenerating: boolean;
    error: string | null;
    setCards: (cards: CardCopy[]) => void;
    updateCard: (cardNumber: number, data: Partial<CardCopy>) => void;
    selectVariant: (cardNumber: number, variantId: string) => void;
    setCustomText: (cardNumber: number, text: Partial<CardCopy['customText']>) => void;
    setIsCustom: (cardNumber: number, isCustom: boolean) => void;
    setGenerating: (v: boolean) => void;
    setError: (e: string | null) => void;
    reset: () => void;
    isAllSelected: () => boolean;
}

export const useCopyStore = create<CopyStore>((set, get) => ({
    cards: [],
    isGenerating: false,
    error: null,

    setCards: (cards) => set({ cards }),

    updateCard: (cardNumber, data) =>
        set((state) => ({
            cards: state.cards.map((c) =>
                c.cardNumber === cardNumber ? { ...c, ...data } : c
            ),
        })),

    selectVariant: (cardNumber, variantId) =>
        set((state) => ({
            cards: state.cards.map((c) =>
                c.cardNumber === cardNumber
                    ? { ...c, selectedVariantId: variantId, isCustom: false }
                    : c
            ),
        })),

    setCustomText: (cardNumber, text) =>
        set((state) => ({
            cards: state.cards.map((c) =>
                c.cardNumber === cardNumber
                    ? {
                        ...c,
                        customText: { ...c.customText, id: 'custom', mainCopy: '', subCopy: '', ...text } as CardCopy['customText'],
                        isCustom: true,
                        selectedVariantId: undefined,
                    }
                    : c
            ),
        })),

    setIsCustom: (cardNumber, isCustom) =>
        set((state) => ({
            cards: state.cards.map((c) =>
                c.cardNumber === cardNumber
                    ? { ...c, isCustom, selectedVariantId: isCustom ? undefined : c.selectedVariantId }
                    : c
            ),
        })),

    setGenerating: (v) => set({ isGenerating: v }),
    setError: (e) => set({ error: e }),
    reset: () => set({ cards: [], isGenerating: false, error: null }),

    isAllSelected: () => {
        const { cards } = get();
        if (cards.length !== 7) return false;
        return cards.every(
            (c) => c.selectedVariantId || (c.isCustom && c.customText?.mainCopy)
        );
    },
}));
