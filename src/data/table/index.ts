import type { BusinessSlug } from '../business-pages';
import { chefsTable } from './chefs-table.ts';
import type { TablePageData } from './types';

export const tablePages: Partial<Record<BusinessSlug, TablePageData>> = { 'chefs-table': chefsTable };
