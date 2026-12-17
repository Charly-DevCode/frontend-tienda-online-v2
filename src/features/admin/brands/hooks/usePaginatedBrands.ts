import { useQuery } from '@tanstack/react-query';

import {
  getBrandPaginatedAction
} from '@/features/admin/brands/actions/get-brand-paginated.action';

import type { 
  ICategoryQueryParams 
} from '@/features/admin/interfaces/categories.dto';


export const usePaginatedBrands = (params: ICategoryQueryParams) => {
  return useQuery({
    queryKey: ['admin-brands', params],
    queryFn: () => getBrandPaginatedAction(params),
    staleTime: 1000 * 60 * 5, // 5 Minutes
  });
}