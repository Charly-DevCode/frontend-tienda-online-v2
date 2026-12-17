import { useQuery } from '@tanstack/react-query';

import { 
  getCategoryPaginatedAction 
} from '@/features/admin/categories/actions/get-category-paginated.action';
import type { 
  ICategoryQueryParams 
} from '@/features/admin/interfaces/categories.dto';


export const usePaginatedCategories = (params: ICategoryQueryParams) => {
  return useQuery({
    queryKey: ['admin-categories', params],
    queryFn: () => getCategoryPaginatedAction(params),
    staleTime: 1000 * 60 * 5, // 5 Minutes
  });
}