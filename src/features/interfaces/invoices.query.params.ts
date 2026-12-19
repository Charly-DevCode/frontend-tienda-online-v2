import type { IQueryParams } from '@/features/interfaces/query.params';

import type {   
  InvoiceStatus 
} from '@/features/admin/interfaces/invoices.dto';


export const INVOICE_SORTER = [
  'id',
  'number',
  'fullname',
  'total'
] as const;

export type InvoiceSort = typeof INVOICE_SORTER[number];

export interface InvoiceQueryParams extends IQueryParams {  
  status?: InvoiceStatus;
  client_id?: number;
  full_name?: string;
  sort_by?: InvoiceSort;  
}