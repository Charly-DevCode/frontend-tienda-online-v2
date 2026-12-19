import { useState } from 'react';

import { 
  useCatalogParams 
} from '@/features/admin/hooks/useCatalogParams';
import { 
  usePaginatedBrands 
} from '@/features/admin/brands/hooks/usePaginatedBrands';
import { 
  useBrandMutation 
} from '@/features/admin/brands/hooks/useBrandMutation';

import { FilterBar } from '@/features/admin/components/FilterBar';
import { 
  BrandForm 
} from '@/features/admin/brands/pages/ui/BrandForm';
import { 
  TableBrands 
} from '@/features/admin/brands/components/TableBrands';
import { 
  CustomPaginator 
} from '@/shared/components/CustomPaginator';

import type {
  IBrandCreate,
  IBrandResponse,
} from '@/features/admin/interfaces/brands.dto';

import '@/features/admin/styles/components/admin-page-header.css';


const EMPTY_BRAND: Partial<IBrandCreate> = {
  id: undefined,
  name: '',
};

export const AdminBrandsPage = () => {
  const [selectedBrand, setSelectedBrand] =
    useState<Partial<IBrandCreate>>(EMPTY_BRAND);

  const {
    catalogParams,
    handlePageChange,
    handleChangeName,
    handleSortField,
    handleOrderChange,
  } = useCatalogParams(10);

  const { data, isError, isLoading } = usePaginatedBrands(
    catalogParams
  );
  const { saveBrandMutation, deleteBrandMutation } = useBrandMutation();

  const handleSelectBrand = (brand: IBrandResponse) => {
    setSelectedBrand({
      id: brand.id,
      name: brand.name,
    });
  };

  const handleSubmitBrand = async (brandLike: IBrandCreate) => {
    await saveBrandMutation.mutateAsync(
      {
        ...brandLike,
        id: selectedBrand.id,
      },
      {
        onSuccess: () => {
          setSelectedBrand(EMPTY_BRAND);
        },
      }
    );
  };

  const handleDeleteBrand = async (brand: IBrandResponse) => {
    await deleteBrandMutation.mutateAsync(brand.id, {
      onSuccess: () => {
        if (selectedBrand.id === brand.id) {
          setSelectedBrand(EMPTY_BRAND);
        }
      },
    });
  };

  const mutationError = saveBrandMutation.error || deleteBrandMutation.error;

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
      
      <div className='admin-page__header'>
        <h1 className='admin-page__title'>Gestión de Marcas</h1>

        <BrandForm
          key={selectedBrand.id ?? undefined}
          brand={selectedBrand}
          onSubmit={handleSubmitBrand}
        />
      </div>

      {mutationError && (
        <p role='alert'>
          {mutationError.message || 'Ocurrió un error al procesar la marca.'}
        </p>
      )}

      {!isError ? (
        <>
          <TableBrands
            data={data?.brands ?? []}
            onRowClick={handleSelectBrand}
            onDelete={handleDeleteBrand}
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
  );
};