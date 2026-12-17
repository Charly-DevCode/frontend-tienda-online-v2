import { api } from '@/shared/api/api';

import type { 
  ICategoryPaginationResponse, 
  ICategoryQueryParams  
} from '@/features/admin/interfaces/categories.dto';


export const getCategoryPaginatedAction = async(
  params: ICategoryQueryParams
): Promise<ICategoryPaginationResponse> => {
  try {
    const { data } = await api.get<ICategoryPaginationResponse>(
      '/admin/categories', {
    params: {
      page: params.page,
      page_size: params.page_size,
      id: params.id,
      name: params.name,
      sort_by: params.sort_by,
      sort_order: params.sort_order
    }
  });
  return data;
  
  } catch (error) {
    return {
      counter: 0,
      pages: 0,
      offset: 0,
      page: 1,
      page_size: params.page_size || 10,
      categories: []
    };
  }
}
