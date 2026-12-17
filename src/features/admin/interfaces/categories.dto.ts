import type { IQueryParams } from "@/features/interfaces/query.params";

export interface ICategoryCreate {
  id?: number;
  name: string;
}

export interface ICategoryResponse {
  id: number;
  name: string;
  slug: string;
}

export interface ICategoryPaginationResponse {
  counter: number; 
  pages: number;
  offset: number;
  page: number;
  page_size: number;
  categories: ICategoryResponse[];
}

export type CategorySortField = 'id' | 'name';

export interface ICategoryQueryParams extends IQueryParams {  
  id?: number;
  name?: string;
  sort_by?: CategorySortField,    
}