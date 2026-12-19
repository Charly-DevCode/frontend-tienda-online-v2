import { useQuery } from '@tanstack/react-query';

import { 
  getInvoicesPaginatedAction 
} from '@/features/admin/invoices/actions/get-invoices-paginated.action';

import type { 
  InvoiceQueryParams 
} from '@/features/interfaces/invoices.query.params';


export const usePaginetedInvoices = (
  params: InvoiceQueryParams
) => {
  return useQuery({
    queryKey: ['admin-invoices', params],
    queryFn: () => getInvoicesPaginatedAction(params),
    staleTime: 1000 * 60 * 5, // 5 Minutes
  });
}