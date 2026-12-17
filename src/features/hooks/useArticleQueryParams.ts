import { useBaseQueryParams } from "@/features/hooks/useBaseQueryParams";

import {
  ARTICLE_SORT_FIELDS,
  type ArticleSortField,
  type IArticleQueryParams
} from "@/features/interfaces/article.query.params";

export const useArticleQueryParams = (
  defaultPageSize = 6,
  titleParamKey: 'title' | 'query' = 'title',
) => {
  const {
    searchParams,
    setSearchParams,
    baseParams,
    handlePageChange,
    handleOrderChange,
    handleSortField
  } = useBaseQueryParams(defaultPageSize);

  const rawSortBy = searchParams.get('sort_by');
  const sortBy = rawSortBy && (ARTICLE_SORT_FIELDS as readonly string[]).includes(rawSortBy)
    ? (rawSortBy as ArticleSortField)
    : undefined;

  const rawTitle = searchParams.get(titleParamKey);

  const articleParams: IArticleQueryParams = {
    ...baseParams,
    title: rawTitle?.trim() || undefined,
    category: searchParams.get('category') || undefined,
    brand: searchParams.get('brand') || undefined,
    sort_by: sortBy,
  };

  const handleChangeCategory = (value: string) => {
    setSearchParams((prev) => {
      const trimmed = value?.trim() ?? '';
      // Mantiene la URL
      const newParams = new URLSearchParams(prev);

      if (!trimmed || trimmed === 'none') {
        newParams.delete('category');
      } else {
        newParams.set('category', trimmed)
      }

      newParams.delete('page');
      return newParams;
    });
  };

  const handleChangeBrand = (value: string) => {
    setSearchParams((prev) => {
      const trimmed = value?.trim() ?? '';
      // Mantiene la URL
      const newParams = new URLSearchParams(prev);

      if (!trimmed || trimmed === 'none') {
        newParams.delete('brand');
      } else {
        newParams.set('brand', trimmed)
      }

      newParams.delete('page');
      return newParams;
    });
  };

  const handleChangeTitle = (value: string) => {
    const trimmed = value?.trim() ?? '';

    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);

      if (!trimmed) {
        newParams.delete(titleParamKey);
      } else {
        newParams.set(titleParamKey, trimmed);
      }

      newParams.delete('page');
      return newParams;
    });
  };

  return {
    searchParams,
    setSearchParams,
    articleParams,
    handlePageChange,
    handleOrderChange,
    handleSortField,
    handleChangeCategory,
    handleChangeBrand,
    handleChangeTitle
  }
}
