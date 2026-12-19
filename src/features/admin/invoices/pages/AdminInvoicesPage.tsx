import {
  usePaginetedInvoices
} from '@/features/admin/invoices/hooks/usePaginetedInvoices';
import {
  useInvoiceQueryParams
} from '@/features/admin/invoices/hooks/useInvoiceQueryParams';

import { FilterBar } from '@/features/admin/components/FilterBar';
import {
  TableInvoices
} from '@/features/admin/invoices/components/TableInvoices';
import {
  CustomPaginator
} from '@/shared/components/CustomPaginator';

import '@/features/admin/styles/components/admin-page-header.css';


export const AdminInvoicesPage = () => {
  const {
    invoiceParams: params,
    handlePageChange,
    handleChangeFullName,
    handleSortField,
    handleOrderChange
  } = useInvoiceQueryParams();

  const { data, isError, isLoading } = usePaginetedInvoices(params);

  if (isError) return (<p>Hubo un error al cargar las facturas.</p>);


  return (
    <>
      <FilterBar
        values={['id', 'name']}
        searchValue={params.full_name}
        sortFieldValue={params.sort_by}
        sortOrderValue={params.sort_order}
        onSearchChange={handleChangeFullName}
        onSortFieldChange={handleSortField}
        onSortOrderChange={handleOrderChange}
      />

      <div className='admin-page__header'>
        <h1 className='admin-page__title'>Gestión de Facturas</h1>
      </div>

      {
        !isLoading ? (
          <>
            <TableInvoices data={data?.invoices ?? []} />

            <CustomPaginator
              page={data?.page ?? 1}
              pages={data?.pages ?? 1}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <p>Cargando catálogo...</p>
        )
      }
    </>
  )
}
