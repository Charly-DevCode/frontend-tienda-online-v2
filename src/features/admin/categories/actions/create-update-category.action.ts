import { api } from '@/shared/api/api';

import type { 
  ICategoryCreate, 
  ICategoryResponse 
} from '@/features/admin/interfaces/categories.dto';

import { sleep } from '@/shared/utils/sleep';


export const createUpdateCategoryAction = async(
  categoryLike: Partial<ICategoryCreate>
): Promise<ICategoryResponse> => {
  await sleep(1500);

  const {id, name} = categoryLike;

  const isCreated = !id || id === 0;  

  const { data } = await api<ICategoryResponse>({
    url: isCreated 
      ? '/admin/categories/insert' 
      : `/brand/categories/update/${ id }`,
    method: isCreated ? 'POST' : 'PUT',
    data: {
      name: name,
    },
  });

  return data;
}