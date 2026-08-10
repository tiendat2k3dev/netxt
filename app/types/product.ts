export interface Category {
  id: number;
  name: string;
}

export interface ProductType {
  id: number;
  name: string;
  price: number;
  category?: Category;
}
