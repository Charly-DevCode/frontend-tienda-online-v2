import { useMutation, useQueryClient } from '@tanstack/react-query';

import { 
  createUpdateBrandAction 
} from '@/features/admin/brands/actions/create-update-brand.action';
import { 
  deleteBrandAction 
} from '@/features/admin/brands/actions/delete-brand.action';

import type {
  IBrandCreate,
  IBrandResponse,
} from '@/features/admin/interfaces/brands.dto';


export const useBrandMutation = () => {
  const queryClient = useQueryClient();

  const invalidateBrands = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-brands'] });
  };

  const saveBrandMutation = useMutation<
    IBrandResponse,
    Error,
    Partial<IBrandCreate>
  >({
    mutationFn: createUpdateBrandAction,
    onSuccess: invalidateBrands,
  });

  const deleteBrandMutation = useMutation<
    null,
    Error,
    IBrandResponse['id']
  >({
    mutationFn: deleteBrandAction,
    onSuccess: invalidateBrands,
  });

  return {
    saveBrandMutation,
    deleteBrandMutation,
  };
};
