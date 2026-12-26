import type { BusinessSlug } from '../business-pages';
import { fineDining } from './fine-dining.ts';
import type { EveningPageData } from './types';

export const eveningPages: Partial<Record<BusinessSlug, EveningPageData>> = { 'fine-dining': fineDining };
