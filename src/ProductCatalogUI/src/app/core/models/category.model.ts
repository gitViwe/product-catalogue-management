export interface CategoryNode {
  id: number;
  key: number;
  label?: string;
  name: string;
  items?: CategoryNode[];
  children?: CategoryNode[];
}

export interface CategoryCreateDto {
  name: string;
  parentCategoryId?: number | null;
}
