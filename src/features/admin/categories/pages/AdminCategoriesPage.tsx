import { useState } from 'react';

import {
  useCatalogParams
} from '@/features/admin/hooks/useCatalogParams';
import {
  useCategoryMutation
} from '@/features/admin/categories/hooks/useCategoryMutation';
import {
  usePaginatedCategories
} from '@/features/admin/categories/hooks/usePaginatedCategories';

import { FilterBar } from '@/features/admin/components/FilterBar';
import {
  TableCategories
} from '@/features/admin/categories/components/TableCategories';
import { CustomPaginator } from '@/shared/components/CustomPaginator';
import {
  CategoryForm
} from '@/features/admin/categories/pages/ui/CategoryForm';

import type {
  ICategoryCreate,
  ICategoryResponse
} from '@/features/admin/interfaces/categories.dto';

import '@/features/admin/categories/styles/pages/categories-page.css';

const EMPTY_CATEGORY: Partial<ICategoryCreate> = {
  id: undefined,
  name: '',
};

export const AdminCategoriesPage = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<Partial<ICategoryCreate>>(EMPTY_CATEGORY);

  const {
    catalogParams,
    handlePageChange,
    handleChangeName,
    handleSortField,
    handleOrderChange,
  } = useCatalogParams(10);

  const { data, isError, isLoading } = usePaginatedCategories(
    catalogParams
  );
  const { saveCategoryMutation, deleteCategoryMutation } = useCategoryMutation();

  const handleSelectCategory = (category: ICategoryResponse) => {
    setSelectedCategory({
      id: category.id,
      name: category.name,
    });
  };

  const handleSubmitCategory = async (categoryLike: ICategoryCreate) => {
    await saveCategoryMutation.mutateAsync(
      {
        ...categoryLike,
        id: selectedCategory.id,
      },
      {
        onSuccess: () => {
          setSelectedCategory(EMPTY_CATEGORY);
        },
      }
    );
  };

  const handleDeleteCategory = async (category: ICategoryResponse) => {
    await deleteCategoryMutation.mutateAsync(category.id, {
      onSuccess: () => {
        if (selectedCategory.id === category.id) {
          setSelectedCategory(EMPTY_CATEGORY);
        }
      },
    });
  };

  const mutationError = saveCategoryMutation.error || deleteCategoryMutation.error;

  if (isLoading) return <p>Cargando catálogo...</p>;  

  return (
    <>
      <FilterBar
        values={['id', 'name']}
        searchValue={catalogParams.name}
        sortFieldValue={catalogParams.sort_by}
        sortOrderValue={catalogParams.sort_order}
        onSearchChange={handleChangeName}
        onSortFieldChange={handleSortField}
        onSortOrderChange={handleOrderChange}
      />

      <div className='admin-categories__header'>
        <h1 className='admin-categories__title'>Gestión de Marcas</h1>

        <CategoryForm
          key={selectedCategory.id ?? undefined}
          category={selectedCategory}
          onSubmit={handleSubmitCategory}
        />
      </div>

      {mutationError && (
        <p role='alert'>
          {mutationError.message || 'Ocurrió un error al procesar la marca.'}
        </p>
      )}

      {!isError ? (
        <>
          <TableCategories 
            data={data?.categories ?? []} 
            onRowClick={handleSelectCategory}
            onDelete={handleDeleteCategory}
          />

          <CustomPaginator
            page={data?.page ?? 1}
            pages={data?.pages ?? 1}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <p>Hubo un error al cargar las marcas.</p>
      )}
    </>
  )
}
