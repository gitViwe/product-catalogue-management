export interface Product {
  id: number;
  name: string;
  sku: string;
  description: string;
  price: number;
  stockQuantity: number;
  categoryId: number;
  categoryPath: string;
}

export interface ProductCreateDto {
  name: string;
  sku: string;
  description: string;
  price: number;
  stockQuantity: number;
  categoryId: number;
}

export interface ProductUpdateDto extends ProductCreateDto {
  id: number;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}
