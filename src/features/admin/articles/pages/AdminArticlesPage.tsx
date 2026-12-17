import { useNavigate } from 'react-router';

import {
  usePaginetedArticles
} from '@/features/admin/articles/hooks/usePaginetedArticles';

import {
  useArticleQueryParams
} from '@/features/hooks/useArticleQueryParams';

import {
  SortAndFilterBar
} from '@/features/admin/articles/components/SortAndFilterBar';
import {
  TableArticles
} from '@/features/admin/articles/components/TableArticles';
import {
  CustomPaginator
} from '@/shared/components/CustomPaginator';
import { Button } from '@/shared/components/ui/Button';


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

import '@/features/admin/articles/styles/pages/articles-page.css';


export const AdminArticlesPage = () => {
  const navigate = useNavigate();

  const {
    articleParams: params,
    handleChangeCategory,
    handleChangeBrand,
    handleSortField,
    handleOrderChange,
    handlePageChange
  } = useArticleQueryParams(10);

  const { data, isError, isLoading } = usePaginetedArticles(params);

  if (isError) return (<p>Hubo un error al cargar los artículos.</p>);

  return (
    <>
      <SortAndFilterBar
        categoryValue={params.category}
        brandValue={params.brand}
        sortFieldValue={params.sort_by}
        sortOrderValue={params.sort_order}
        onCategoryChange={handleChangeCategory}
        onBrandChange={handleChangeBrand}
        onSortFieldChange={handleSortField}
        onSortOrderChange={handleOrderChange}
      />

      <div className='admin-articles__header'>
        <h1 className='admin-articles__title'>Gestión de Artículos</h1>

        <Button
          variant='secondary'
          onClick={() => navigate('/admin/articles/insert')}
          className='admin-articles__insert'
        >
          <FontAwesomeIcon icon={faPlus} />
          <span>Nuevo</span>
        </Button>
      </div>

      {isLoading ? (
        <p>Cargando catálogo...</p>
      ) : (
        <>
          <TableArticles data={data?.articles ?? []} />

          <CustomPaginator
            page={data?.page ?? 1}
            pages={data?.pages ?? 1}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </>
  );
}