import { api } from '@/shared/api/api';

import type { 
  IInvoicePaginationResponse,
  InvoiceStatus 
} from '@/features/admin/interfaces/invoices.dto';


export const INVOICE_SORTER = [
  'id',
  'number',
  'fullname',
  'total'
] as const;

export type InvoiceSort = typeof INVOICE_SORTER[number];

export interface InvoiceQueryParams {
  page_size?: number;
  page?: number;
  status?: InvoiceStatus;
  client_id?: number;
  full_name?: string;
  sort_by?: InvoiceSort;
  sort_order?: 'asc' | 'desc';
}

export const getInvoicesPaginatedAction = async(
  params: InvoiceQueryParams
): Promise<IInvoicePaginationResponse> => {

  try {
    const { data } = await api.get<IInvoicePaginationResponse>(
      '/admin/invoices', {
      params: {
        id: params.client_id,
        full_name: params.full_name,
        status: params.status,
        sort_by: params.sort_by,
        sort_order: params.sort_order
      }
    });
    return data;

  } catch (error) {
    return {
      counter: 0,
      pages: 0,
      offset: 0,
      page: 1,
      page_size: params.page_size || 10,
      invoices: []
    };
  }
}
