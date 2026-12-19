import { useForm } from 'react-hook-form';

import { Button } from '@/shared/components/ui/Button'

import type { 
  ICategoryCreate 
} from '@/features/admin/interfaces/categories.dto';

import '@/features/admin/styles/components/admin-form.css'
import '@/features/admin/styles/components/admin-inline-form.css';

interface CategoryFormProps {
  category?: Partial<ICategoryCreate>;
  onSubmit: (CategoryLike: ICategoryCreate) => Promise<void> | void;
}

export const CategoryForm = ({
  category,
  onSubmit
}: CategoryFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ICategoryCreate>({
    defaultValues: {
      id: category?.id,
      name: category?.name ?? '',
    },
  });

  const handleFormSubmit = async (data: ICategoryCreate) => {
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
          placeholder='Ingrese la categoría'
          {...register('name', {
            required: 'La Categoría es requerida.',
            validate: (value) =>
              value.trim().length > 0 || 'La Categoría es requerida.',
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
        {category?.id ? 'Actualizar' : 'Añadir'}
      </Button>
    </form>
  );
};