import { create } from 'zustand';
import type { CurriculumInput, BrandSettings, UploadedImage, GenerateOptions } from '../../../shared/types';

interface CurriculumStore {
    curriculum: CurriculumInput;
    brand: BrandSettings;
    images: UploadedImage[];
    options: GenerateOptions;
    setCurriculum: (data: Partial<CurriculumInput>) => void;
    setBrand: (data: Partial<BrandSettings>) => void;
    addImage: (img: UploadedImage) => void;
    updateImage: (id: string, data: Partial<UploadedImage>) => void;
    removeImage: (id: string) => void;
    reorderImages: (images: UploadedImage[]) => void;
    setOptions: (opts: Partial<GenerateOptions>) => void;
    reset: () => void;
}

const defaultCurriculum: CurriculumInput = {
    title: '',
    target: '기업',
    duration: { value: 8, unit: '시간' },
    content: '',
    keywords: [],
    instructor: { name: '', organization: '', profile: '' },
};

const defaultBrand: BrandSettings = {
    primaryColor: '#384FAD',
    secondaryColor: '#5357BA',
    accentColor: '#84F34C',
    violetColor: '#9C6BD6',
    cyanColor: '#2EADFA',
    presetTheme: 'joksun',
    logoUrl: '/ai-logo.png',
};

const defaultOptions: GenerateOptions = {
    tone: '전문적',
    style: '교육특화',
    language: 'ko',
};

export const useCurriculumStore = create<CurriculumStore>((set) => ({
    curriculum: defaultCurriculum,
    brand: defaultBrand,
    images: [],
    options: defaultOptions,

    setCurriculum: (data) =>
        set((state) => ({ curriculum: { ...state.curriculum, ...data } })),

    setBrand: (data) =>
        set((state) => ({ brand: { ...state.brand, ...data } })),

    addImage: (img) =>
        set((state) => ({ images: [...state.images, img] })),

    updateImage: (id, data) =>
        set((state) => ({
            images: state.images.map((img) => (img.id === id ? { ...img, ...data } : img)),
        })),

    removeImage: (id) =>
        set((state) => ({ images: state.images.filter((img) => img.id !== id) })),

    reorderImages: (images) => set({ images }),

    setOptions: (opts) =>
        set((state) => ({ options: { ...state.options, ...opts } })),

    reset: () => set({ curriculum: defaultCurriculum, brand: defaultBrand, images: [], options: defaultOptions }),
}));
