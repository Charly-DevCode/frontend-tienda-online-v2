import { api } from '@/shared/api/api';

import type { 
  IBrandCreate,
  IBrandResponse
} from '@/features/admin/interfaces/brands.dto';
import { sleep } from '@/shared/utils/sleep';


export const createUpdateBrandAction = async(
  brandLike: Partial<IBrandCreate>
): Promise<IBrandResponse> => {
  await sleep(1500);

  const { id, name } = brandLike;
  const isCreated = !id || id === 0;

  const { data } = await api<IBrandResponse>({
    url: isCreated
      ? '/admin/brands/insert'
      : `/admin/brands/update/${id}`,
    method: isCreated ? 'POST' : 'PUT',
    data: {
      name: name,
    },
  });

  return data;
}