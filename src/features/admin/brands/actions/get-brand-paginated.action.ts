import { api } from '@/shared/api/api';

import type { 
  ICategoryQueryParams 
} from '@/features/admin/interfaces/categories.dto';

import type { 
  IBrandPaginationResponse
} from '@/features/admin/interfaces/brands.dto';



export const getBrandPaginatedAction = async(
  params: ICategoryQueryParams
): Promise<IBrandPaginationResponse> => {
  try {
    const { data } = await api.get<IBrandPaginationResponse>(
      '/admin/brands', {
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
      brands: []
    };
  }
}
 