export interface IBrandCreate {
  id: number;
  name: string;
}

export interface IBrandResponse {
  id: number;
  name: string;
  slug: string;
}

export interface IBrandPaginationResponse {
  counter: number; 
  pages: number;
  offset: number;
  page: number;
  page_size: number;
  brands: IBrandResponse[];
}