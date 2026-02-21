export interface CurriculumInput {
  title: string;
  target: '기업' | '공공기관' | '학교' | '일반인' | string;
  duration: { value: number; unit: '시간' | '일' | '주' };
  content: string;
  keywords: string[];
  instructor: {
    name: string;
    organization: string;
    profile: string;
  };
}

export interface BrandSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  violetColor?: string;
  cyanColor?: string;
  presetTheme?: string;
  logoUrl?: string;
}

export interface UploadedImage {
  id: string;
  url: string;
  description: string;
  placement: 'cover' | 'instructor' | 'curriculum' | 'benefits' | 'testimonials' | string;
  order: number;
}

export interface CopyVariant {
  id: string;
  mainCopy: string;
  subCopy: string;
  bodyCopy?: string;
  cta?: string;
}

export interface CardCopy {
  cardNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  cardType: string;
  variants: CopyVariant[];
  selectedVariantId?: string;
  isCustom: boolean;
  customText?: CopyVariant;
}

export interface PosterCard {
  cardNumber: number;
  imageUrl: string;
  imageBlob?: Blob;
  textContent: {
    mainCopy: string;
    subCopy: string;
    bodyCopy: string;
    cta?: string;
  };
}

export interface GenerateOptions {
  tone: '전문적' | '친근한' | '열정적' | '신뢰감' | '혁신적';
  style: '미니멀' | '비즈니스' | '크리에이티브' | '교육특화';
  language: 'ko' | 'en';
}

export const CARD_TYPES = [
  { number: 1, type: '커버/타이틀' },
  { number: 2, type: '문제제기/Why' },
  { number: 3, type: '강사소개' },
  { number: 4, type: '커리큘럼요약' },
  { number: 5, type: '기대효과/혜택' },
  { number: 6, type: '후기/신뢰' },
  { number: 7, type: 'CTA/등록안내' },
] as const;
