export interface ICategoryCreate {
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