export const INVOICE_STATUSES = [
  'pending',  // Pendiente de pago
  'paid',     // Pagada
  'voided',   // Anulada
  'refunded', // Reembolsada  
] as const;

export type InvoiceStatus = typeof INVOICE_STATUSES[number];

export interface IUpdateInvoiceStatus {
  status: InvoiceStatus;
}

export interface IInvoiceResponse {
  id: number; // entero
  invoice_number: string;
  date: string;
  status: InvoiceStatus;
  fullname: string;
  total: number; // Decimal
}

export interface IInvoicePaginationResponse {
  counter: number; // entero
  pages: number;  // entero
  offset: number;  // entero
  page: number;  // entero
  page_size: number;  // entero
  invoices: IInvoiceResponse[];
}

export const getInvoiceStatus = (
  state: string | null | undefined
): InvoiceStatus | undefined => {
  if(!state) return;  

  return INVOICE_STATUSES.find((status) => status===state);
}