import { useSearchParams } from 'react-router';
import type { IQueryParams, SortOrder } from '@/features/interfaces/query.params';
import { parsePositiveInt } from '@/shared/utils/parsers';

export const parseSortOrder = (value: string | null): SortOrder => {
  const order: SortOrder = value === 'desc' ? 'desc' : 'asc';
  return order;
};

export const useBaseQueryParams = (defaultPageSize = 6) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const baseParams: IQueryParams = {
    page_size: parsePositiveInt(searchParams.get('page_size'), defaultPageSize),
    page: parsePositiveInt(searchParams.get('page'), 1),
    sort_order: parseSortOrder(searchParams.get('sort_order')),
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (newPage <= 1) {
        next.delete('page');
      } else {
        next.set('page', String(newPage));
      }

      return next;
    });
  };

  const handleOrderChange = (sort: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (!sort || sort === 'asc') {
        next.delete('sort_order');
      } else {
        next.set('sort_order', sort);
      }

      next.delete('page');
      return next;
    });
  };

  const handleSortField = (field: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (!field || field === 'none') {
        next.delete('sort_by');
        next.delete('sort_order');
      } else {
        next.set('sort_by', field);
      }

      next.delete('page');
      return next;
    });
  };

  return {
    searchParams,
    setSearchParams,
    baseParams,
    handlePageChange,
    handleOrderChange,
    handleSortField
  };
};