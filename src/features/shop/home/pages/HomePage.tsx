import {
  usePaginatedArticles
} from '@/features/shop/home/hooks/usePaginatedArticles';

import {
  ArticlesGrid
} from '@/features/shop/home/components/ArticlesGrid';
import { CustomPaginator } from '@/shared/components/CustomPaginator';

import { useArticleQueryParams } from '@/features/hooks/useArticleQueryParams';


export const HomePage = () => {
  const {
    articleParams: params,
    handlePageChange
  } = useArticleQueryParams(6, 'query');

  const { data, isError, isLoading } = usePaginatedArticles(params);

  if (isLoading) return <p>Cargando catálogo...</p>;

  if (isError) return <p>Hubo un error al cargar los artículos.</p>;

  return (
    <div className='home-page'>
      <ArticlesGrid articles={data?.articles ?? []} />

      <CustomPaginator
        page={data?.page ?? 1}
        pages={data?.pages ?? 1}
        onPageChange={handlePageChange}
      />
    </div>
  )
}