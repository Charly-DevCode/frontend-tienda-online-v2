import type { IItemBase } from "@/features/interfaces/item.base.dto";

const Status = [
  'pending',      // Pendiente de pago
  'paid',         // Pagada
  'voided',       // Anulada y/o
  'refunded'      // Reembolsada
] as const

export type InvoiceStatus = keyof typeof Status;

export interface IInvoiceBase {
  items: IItemBase[];
}

export interface IInvoicePublic extends IInvoiceBase {
  invoiceNumber: string;
  date: string;
  status: InvoiceStatus;
  fullName: string;  
}

export interface ICheckoutResponse{
  invoice_id: number;
  invoice_number: string;
  total: number;
  client_secret: string;
}