import { api } from '@/shared/api/api'

import type { 
  ICategoryPaginationResponse 
} from '@/features/admin/interfaces/categories.dto'


export interface ICategoryQueryParams {
  page_size?: number;
  page?: number;
  id?: number;
  name?: string;
  sort_by?: 'id' | 'name',  
  sort_order?: 'asc' | 'desc',
}

export const getCategoryPaginatedAction = async(
  params: ICategoryQueryParams
): Promise<ICategoryPaginationResponse> => {
  try {
    const { data } = await api.get<ICategoryPaginationResponse>(
      '/admin/categories', {
    params: {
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
