export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_path: string | null;
  created_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  path: string;
  alt: string | null;
  is_primary: boolean;
  sort_order: number;
  created_at: string;
}

export interface ProductDimensions {
  width?: number;
  height?: number;
  depth?: number;
  weight?: number;
  unit?: string;
}

export interface Product {
  id: string;
  category_id: string | null;
  title: string;
  slug: string;
  description: string | null;
  price: number | null;
  price_on_request: boolean;
  featured: boolean;
  in_stock: boolean;
  dimensions: ProductDimensions | null;
  materials: string | null;
  created_at: string;
  category?: Category;
  product_images?: ProductImage[];
}

export interface ContactMessage {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  message: string | null;
  created_at: string;
}
