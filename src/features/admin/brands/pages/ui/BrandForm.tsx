import { useForm } from 'react-hook-form';

import { Button } from '@/shared/components/ui/Button';
import type { IBrandCreate } from '@/features/admin/interfaces/brands.dto';

import '@/features/admin/styles/components/admin-form.css';
import '@/features/admin/styles/components/admin-inline-form.css';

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
    <form
      className='admin-inline-form'
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
    >
      <div className='admin-inline-form__group'>
        <input
          type='text'
          className={`admin-form__input admin-form__input--compact ${
            errors.name ? 'admin-form__input--error' : ''
          }`}
          aria-invalid={Boolean(errors.name)}
          placeholder='Ingrese la marca'
          {...register('name', {
            required: 'La Marca es requerida.',
            validate: (value) =>
              value.trim().length > 0 || 'La Marca es requerida.',
          })}
        />
        {errors.name && (
          <span className='admin-form__error'>{errors.name.message}</span>
        )}
      </div>

      <Button
        type='submit'
        variant='secondary'
        className='admin-page__insert'
        disabled={isSubmitting}
      >
        {brand?.id ? 'Actualizar' : 'Añadir'}
      </Button>
    </form>
  );
};