import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router';

import {
  CustomTitle
} from '@/shared/components/CustomTitle';
import {
  ComboBrands
} from '@/features/admin/brands/components/ComboBrands';
import {
  ComboCategories
} from '@/features/admin/categories/components/ComboCategories';
import {
  SingleImageUploader
} from '@/shared/components/SingleImageUploader';
import {
  ComboBoxUnits
} from '@/features/admin/articles/components/ComboBoxUnits';
import {
  FormActions
} from '@/features/admin/components/FormActions';

import type {
  IArticleResponse
} from '@/features/admin/interfaces/articles.dto';
import type {
  ArticleFormValues
} from '@/features/admin/articles/interfaces/article-form-value';

import '@/features/admin/styles/components/admin-form.css';

interface ArticleFormProps {
  title: string;
  subtitle: string;
  article: IArticleResponse;
  onSubmit: (productLike: Partial<ArticleFormValues>) => Promise<void>;
}

export const ArticleForm = ({
  title,
  subtitle,
  article,
  onSubmit
}: ArticleFormProps) => {

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors }
  } = useForm<IArticleResponse>({
    defaultValues: article
  });

  // Valida si es un insert o update
  const isInsert = Boolean(!article.title || article.title.trim() === '');

  const navigate = useNavigate();

  return (
    <div className="admin-form-layout admin-form-layout--split">
      <form
        className="admin-form"
        onSubmit={handleSubmit(
          onSubmit,
          (errors) => {
            console.log("⚠️ El formulario tiene errores de validación:", errors);
          }
        )}
      >
        <CustomTitle title={title} subtitle={subtitle} />

        <div className="admin-form__container">
          <div className="admin-form__info">
            <h2 className="admin-form__info-title">
              Información del artículo
            </h2>
          </div>

          <div className="admin-form__content">
            <div className="admin-form__field">
              <label className="admin-form__label">Title</label>
              <input
                type="text"
                className="admin-form__input"
                {...register('title', {
                  required: isInsert
                })}
              />
              {errors.title && (
                <p className="admin-form__error">
                  Title is required
                </p>
              )}
            </div>

            <div className="admin-form__field">
              <label className="admin-form__label">Units</label>
              <Controller
                name="units_type"
                control={control}
                rules={{ required: 'Units is required' }}
                render={({ field }) => (
                  <ComboBoxUnits
                    value={field.value}
                    onChange={field.onChange}
                    className="form-combobox"
                  />
                )}
              />
              {errors.units_type && (
                <p className="admin-form__error">
                  {String(errors.units_type.message)}
                </p>
              )}
            </div>

            <div className="admin-form__field">
              <label className="admin-form__label">Price</label>
              <input
                type="number"
                className="admin-form__input"
                {...register('price', {
                  required: isInsert,
                  min: isInsert ? {
                    value: 1,
                    message: 'The price must be at least 1'
                  } : undefined,
                })}
              />
              {errors.price && (
                <p className="admin-form__error">
                  {String(errors.price.message)}
                </p>
              )}
            </div>

            <div className="admin-form__field">
              <label className="admin-form__label">Cost</label>
              <input
                type="number"
                className="admin-form__input"
                {...register('cost', {
                  required: isInsert,
                  min: isInsert ? {
                    value: 1,
                    message: 'The cost must be at least 1'
                  } : undefined,
                })}
              />
              {errors.cost && (
                <p className="admin-form__error">
                  {String(errors.cost.message)}
                </p>
              )}
            </div>

            {/* INICIO DEL TERNARIO (Insert vs Update para Quantity, Brand y Category) */}
            {isInsert ? (
              <>
                <div className="admin-form__field">
                  <label className="admin-form__label">Quantity</label>
                  <input
                    type="number"
                    className="admin-form__input"
                    {...register('stock', {
                      required: isInsert,
                      min: {
                        value: 1,
                        message: 'The stock must be at least 1'
                      }
                    })}
                  />
                  {errors.stock && (
                    <p className="admin-form__error">
                      {String(errors.stock.message)}
                    </p>
                  )}
                </div>

                <div className="admin-form__field">
                  <label className="admin-form__label">Brand</label>
                  <Controller
                    name="brand_id"
                    control={control}
                    rules={{ required: 'Brand is required' }}
                    render={({ field }) => (
                      <ComboBrands
                        value={field.value}
                        onChange={field.onChange}
                        valueKey="id"
                      />
                    )}
                  />
                  {errors.brand_id && (
                    <p className="admin-form__error">
                      {String(errors.brand_id.message)}
                    </p>
                  )}
                </div>

                <div className="admin-form__field">
                  <label className="admin-form__label">Category</label>
                  <Controller
                    name="category_id"
                    control={control}
                    rules={{ required: 'category is required' }}
                    render={({ field }) => (
                      <ComboCategories
                        value={field.value}
                        onChange={field.onChange}
                        valueKey="id"
                      />
                    )}
                  />
                  {errors.category_id && (
                    <p className="admin-form__error">
                      {String(errors.category_id.message)}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="admin-form__field">
                  <label className="admin-form__label">Category</label>
                  <p className="admin-form__static-value">
                    {article.category_name || 'N/A'}
                  </p>
                </div>

                <div className="admin-form__field">
                  <label className="admin-form__label">Brand</label>
                  <p className="admin-form__static-value">
                    {article.brand_name || 'N/A'}
                  </p>
                </div>

                <div className="admin-form__field">
                  <label className="admin-form__label">Quantity</label>
                  <p className="admin-form__static-value">
                    {article.stock} {article.units_type}
                  </p>
                </div>
              </>
            )}
            {/* FIN DEL TERNARIO */}

            <div className="admin-form__field">
              <label className="admin-form__label">Detail</label>
              <textarea
                className="admin-form__textarea"
                {...register('detail')}
              />
            </div>

            <FormActions
              onCancel={() => navigate('/admin/articles')}
            />
          </div>
        </div>
      </form>

      <aside className="admin-form__aside admin-form__aside--sticky">
        <SingleImageUploader
          setValue={setValue}
          name="image"
          label="Imagen del artículo"
          currentImage={article.image}
        />
      </aside>
    </div>
  );
};