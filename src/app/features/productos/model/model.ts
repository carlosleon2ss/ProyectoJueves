export interface Producto {
  id: number;
  category_id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_path: string;
  active: boolean;
}