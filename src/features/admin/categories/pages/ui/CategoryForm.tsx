import { useForm } from 'react-hook-form';

import { Button } from '@/shared/components/ui/Button'

import type { 
  ICategoryCreate 
} from '@/features/admin/interfaces/categories.dto';

import '@/features/admin/categories/styles/ui/category-form.css'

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
    <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <input
        type='text'
        className={`admin-categories__input ${errors.name ? 'admin-categories__input--error' : ''
          }`}
        aria-invalid={Boolean(errors.name)}
        placeholder='Ingrese la categoría'
        {...register('name', {
          required: 'La Categoría es requerida.',
          validate: (value) =>
            value.trim().length > 0 || 'La Categoría es requerida.',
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
        className='admin-categories__insert'
        disabled={isSubmitting}
      >
        {category?.id ? 'Actualizar' : 'Añadir'}
      </Button>
    </form>
  )
}
