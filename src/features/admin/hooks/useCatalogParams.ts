import { 
  useBaseQueryParams 
} from '@/features/hooks/useBaseQueryParams';

import type { 
  CategorySortField,
  ICategoryQueryParams 
} from '@/features/admin/interfaces/categories.dto';

import { parsePositiveInt } from '@/shared/utils/parsers';


const parseCategorySortField = (
  value: string | null
): CategorySortField =>
  value === 'name' ? 'name' : 'id';

export const useCatalogParams = (defaultPageSize = 6) => {
  const {
    searchParams,
    setSearchParams,
    baseParams,
    handlePageChange,
    handleOrderChange,
    handleSortField
  } = useBaseQueryParams(defaultPageSize);

  const catalogParams: ICategoryQueryParams = {
    ...baseParams,
    id: parsePositiveInt(searchParams.get('id'), 1),
    name: searchParams.get('name')?.trim() || undefined,
    sort_by: parseCategorySortField(searchParams.get('sort_by'))   
  };
  
  const handleChangeId = (id: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (!id || id <= 1) {
        next.delete('id');
      } else {
        next.set('id', String(id));
      }

      next.delete('page');
      return next;
    });
  };

  const handleChangeName = (name: string) => {
    const trimmed = name?.trim() ?? '';

    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (!trimmed || trimmed === 'none') {
        next.delete('name');
      } else {
        next.set('name', trimmed);
      }

      next.delete('page');
      return next;
    });
  };

  return {
    searchParams,
    setSearchParams,
    catalogParams,
    handlePageChange,
    handleOrderChange,
    handleSortField,
    handleChangeId,
    handleChangeName
  };
}