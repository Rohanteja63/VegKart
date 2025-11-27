import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
  created_at: string;
}

export interface DBProduct {
  id: string;
  name: string;
  description: string | null;
  category: string;
  image_url: string | null;
  is_organic: boolean;
  is_fresh: boolean;
  is_bestseller: boolean;
  stock: number;
  created_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  unit: string;
  price: number;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  address_id: string | null;
  total_amount: number;
  delivery_fee: number;
  payment_method: string;
  payment_status: string;
  order_status: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  variant_id: string;
  quantity: number;
  price: number;
  created_at: string;
}
