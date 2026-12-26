import type { BusinessSlug } from '../business-pages';
import { chefsTable } from './chefs-table.ts';
import { fineDining } from './fine-dining.ts';
import type { EveningPageData } from './types';

export const eveningPages: Partial<Record<BusinessSlug, EveningPageData>> = { 'chefs-table': chefsTable, 'fine-dining': fineDining };
