import type { BusinessSlug } from '../business-pages';
import { hotelRestaurant } from './hotel-restaurant.ts';
import type { MealsPageData } from './types';

export const mealsPages: Partial<Record<BusinessSlug, MealsPageData>> = { 'hotel-restaurant': hotelRestaurant };
