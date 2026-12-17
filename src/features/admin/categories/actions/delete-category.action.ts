import { api } from '@/shared/api/api';

export const deleteCategoryAction = async (
  categoryId: number
): Promise<null> => {
  try {
    const { data } = await api.delete<null>(
      `/admin/categories/delete/${ categoryId }`
    );
  
    return data ?? null;
  } catch (error) {
    throw new Error('No se pudo eliminar la categoría');
  }  
}