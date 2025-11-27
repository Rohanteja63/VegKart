export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  tags: string[];
  stock: number;
  description: string;
  variants: ProductVariant[];
  isBestSeller?: boolean;
  isOrganic?: boolean;
  isFresh?: boolean;
}

export interface ProductVariant {
  unit: string;
  price: number;
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Delivered' | 'In Progress' | 'Cancelled';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}
