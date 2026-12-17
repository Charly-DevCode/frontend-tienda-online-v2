import { useMutation, useQueryClient } from '@tanstack/react-query';

import {
  createUpdateCategoryAction
} from '@/features/admin/categories/actions/create-update-category.action';
import {
  deleteCategoryAction
} from '@/features/admin/categories/actions/delete-category.action';

import type {
  ICategoryCreate,
  ICategoryResponse,
} from '@/features/admin/interfaces/categories.dto';


export const useCategoryMutation = () => {
  const queryClient = useQueryClient();

  const invalidateCategories = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
  };

  const saveCategoryMutation = useMutation<
    ICategoryResponse,
    Error,
    Partial<ICategoryCreate>
  >({
    mutationFn: createUpdateCategoryAction,
    onSuccess: invalidateCategories,
  });

  const deleteCategoryMutation = useMutation<
    null,
    Error,
    ICategoryResponse['id']
  >({
    mutationFn: deleteCategoryAction,
    onSuccess: invalidateCategories,
  });

  return {
    saveCategoryMutation,
    deleteCategoryMutation,
  };
}