export type SortOrder = 'asc' | 'desc';

export interface IQueryParams {
  page_size?: number;
  page?: number;     
  sort_order?: SortOrder;    
}