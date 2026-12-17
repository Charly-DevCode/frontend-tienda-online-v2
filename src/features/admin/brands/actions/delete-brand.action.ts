import { api } from '@/shared/api/api';

export const deleteBrandAction = async (
  brandId: number
): Promise<null> => {
  try {
    const { data } = await api.delete<null>(
      `/admin/brands/delete/${ brandId }`
    );
  
    return data ?? null;
  } catch (error) {
    throw new Error('No se pudo eliminar la marca');
  }  
}
