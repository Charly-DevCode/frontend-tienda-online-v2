import { 
  useBaseQueryParams 
} from "@/features/hooks/useBaseQueryParams";

import type { 
  InvoiceQueryParams 
} from "@/features/interfaces/invoices.query.params";

import { 
  getInvoiceStatus 
} from "@/features/admin/interfaces/invoices.dto";


export const useInvoiceQueryParams = (
  defaultPageSize = 6,
) => {
  const {
    searchParams,
    setSearchParams,
    baseParams,
    handlePageChange,
    handleOrderChange,
    handleSortField
  } = useBaseQueryParams(defaultPageSize);

  const invoiceParams: InvoiceQueryParams = {
    ...baseParams,
    status: getInvoiceStatus(searchParams.get('status')) ?? undefined,
    client_id: Number(searchParams.get('clientId')),
    full_name: searchParams.get('fullname') || undefined
  };


  const handleChangeStatus = (value: string) => {
    setSearchParams((prev) => {
      const trimmed = value.trim() ?? '';

      const newParam = new URLSearchParams(prev);

      if(!trimmed || trimmed.length===0){
        searchParams.delete('status');
      } else {
        searchParams.set('status', trimmed);
      } 

      newParam.delete('page');
      return newParam;
    })
  };

  const handleClientIdChange = (value: string) => {
    const trimmed = value.trim() ?? '';
    const isValidNumericId = /^\d+$/.test(trimmed);

    setSearchParams((prev) => {
      const newParam = new URLSearchParams(prev);

      if (isValidNumericId) {
        searchParams.set('clientId', trimmed);
      } else {
        searchParams.delete('clientId');        
      }

      newParam.delete('page');
      return newParam;
    });
  };

  const handleChangeFullName = (value: string) => {
    const trimmed = value.trim() ?? '';

    setSearchParams((prev) => {      
      const newParam = new URLSearchParams(prev);

      if(!trimmed || trimmed.length===0){
        searchParams.delete('fullname');
      } else {
        searchParams.set('fullname', trimmed);
      } 

      newParam.delete('page');
      return newParam;
    })
  };

  return {
    searchParams,
    setSearchParams,   
    invoiceParams, 
    handlePageChange,
    handleOrderChange,
    handleSortField,   
    handleChangeStatus,
    handleClientIdChange,
    handleChangeFullName
  };
}