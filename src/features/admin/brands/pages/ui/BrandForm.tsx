import { useForm } from 'react-hook-form';

import { Button } from '@/shared/components/ui/Button';
import type { IBrandCreate } from '@/features/admin/interfaces/brands.dto';

import '@/features/admin/brands/styles/ui/brand-form.css';

interface BrandFormProps {
  brand?: Partial<IBrandCreate>;
  onSubmit: (brandLike: IBrandCreate) => Promise<void> | void;
}

export const BrandForm = ({ brand, onSubmit }: BrandFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IBrandCreate>({
    defaultValues: {
      id: brand?.id,
      name: brand?.name ?? '',
    },
  });

  const handleFormSubmit = async (data: IBrandCreate) => {
    await onSubmit(data);
    reset({ id: undefined, name: '' });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <input
        type='text'
        className={`admin-brands__input ${errors.name ? 'admin-brands__input--error' : ''
          }`}
        aria-invalid={Boolean(errors.name)}
        placeholder='Ingrese la marca'
        {...register('name', {
          required: 'La Marca es requerida.',
          validate: (value) =>
            value.trim().length > 0 || 'La Marca es requerida.',
        })}
      />
      {
        errors.name && (
          <span>{errors.name.message}</span>
        )
      }

      <Button
        type='submit'
        variant='secondary'
        className='admin-brands__insert'
        disabled={isSubmitting}
      >
        {brand?.id ? 'Actualizar' : 'Añadir'}
      </Button>
    </form>
  );
};