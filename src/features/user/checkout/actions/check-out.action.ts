import type { 
  ICheckoutResponse, 
  IInvoiceBase
} from "@/features/user/checkout/interfaces/invoice.dto";

import { api } from "@/shared/api/api";

export const checkOutAction = async(
  invoice: IInvoiceBase
): Promise<ICheckoutResponse> => {
  const { data } = await api<ICheckoutResponse>({
    url: '/shop/checkout',
    method: 'POST',
    data: { items: invoice.items },
  });
  return data;
}
