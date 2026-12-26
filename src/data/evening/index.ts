import type { BusinessSlug } from '../business-pages';
import { chefsTable } from './chefs-table.ts';
import type { EveningPageData } from './types';

export const eveningPages: Partial<Record<BusinessSlug, EveningPageData>> = { 'chefs-table': chefsTable };
