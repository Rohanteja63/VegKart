/*
  # VegKart Merchant Dashboard Schema

  ## Overview
  This migration creates the complete database schema for the VegKart merchant dashboard application.

  ## 1. New Tables

  ### `merchants`
  - `id` (uuid, primary key) - Merchant user ID (references auth.users)
  - `shop_name` (text) - Name of the merchant's shop
  - `shop_status` (text) - Current shop status: 'open' or 'closed'
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `products`
  - `id` (uuid, primary key) - Product identifier
  - `merchant_id` (uuid, foreign key) - References merchants table
  - `name` (text) - Product name (e.g., "Tomato")
  - `description` (text, nullable) - Product description
  - `image_url` (text, nullable) - Product image URL
  - `price_per_unit` (numeric) - Price in rupees
  - `unit` (text) - Unit of measurement (e.g., "500g", "1kg")
  - `stock_quantity` (numeric) - Available quantity in kg
  - `category` (text) - Product category (Leafy, Root, Fruit, etc.)
  - `status` (text) - Product status: 'available', 'low_stock', 'out_of_stock'
  - `created_at` (timestamptz) - Product creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `orders`
  - `id` (uuid, primary key) - Order identifier
  - `order_number` (text, unique) - Human-readable order number
  - `merchant_id` (uuid, foreign key) - References merchants table
  - `customer_name` (text) - Customer's name
  - `customer_phone` (text) - Customer's phone number
  - `customer_address` (text) - Delivery address
  - `total_amount` (numeric) - Total order amount in rupees
  - `payment_method` (text) - Payment method: 'cod' or 'online'
  - `payment_status` (text) - Payment status: 'pending', 'paid', 'failed'
  - `order_status` (text) - Order status: 'placed', 'accepted', 'packed', 'out_for_delivery', 'delivered', 'cancelled'
  - `created_at` (timestamptz) - Order creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `order_items`
  - `id` (uuid, primary key) - Order item identifier
  - `order_id` (uuid, foreign key) - References orders table
  - `product_id` (uuid, foreign key) - References products table
  - `product_name` (text) - Product name at time of order
  - `product_image_url` (text, nullable) - Product image at time of order
  - `quantity` (numeric) - Quantity ordered
  - `unit` (text) - Unit of measurement
  - `price_per_unit` (numeric) - Price at time of order
  - `subtotal` (numeric) - Line item total
  - `created_at` (timestamptz) - Item creation timestamp

  ## 2. Security
  - Enable RLS on all tables
  - Add policies for authenticated merchants to manage their own data
  - Merchants can only access their own products and orders

  ## 3. Important Notes
  - All monetary values use numeric type for precision
  - Stock quantity triggers automatic status updates
  - Order numbers are auto-generated with prefix 'ORD'
  - Timestamps use timestamptz for timezone awareness
*/

-- Create merchants table
CREATE TABLE IF NOT EXISTS merchants (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  shop_name text NOT NULL,
  shop_status text NOT NULL DEFAULT 'open' CHECK (shop_status IN ('open', 'closed')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE merchants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Merchants can view own profile"
  ON merchants FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Merchants can update own profile"
  ON merchants FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Merchants can insert own profile"
  ON merchants FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_id uuid NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text DEFAULT '',
  image_url text,
  price_per_unit numeric(10, 2) NOT NULL CHECK (price_per_unit >= 0),
  unit text NOT NULL DEFAULT '1kg',
  stock_quantity numeric(10, 2) NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  category text NOT NULL DEFAULT 'Other',
  status text NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'low_stock', 'out_of_stock')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Merchants can view own products"
  ON products FOR SELECT
  TO authenticated
  USING (auth.uid() = merchant_id);

CREATE POLICY "Merchants can insert own products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = merchant_id);

CREATE POLICY "Merchants can update own products"
  ON products FOR UPDATE
  TO authenticated
  USING (auth.uid() = merchant_id)
  WITH CHECK (auth.uid() = merchant_id);

CREATE POLICY "Merchants can delete own products"
  ON products FOR DELETE
  TO authenticated
  USING (auth.uid() = merchant_id);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  merchant_id uuid NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_address text NOT NULL,
  total_amount numeric(10, 2) NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
  payment_method text NOT NULL DEFAULT 'cod' CHECK (payment_method IN ('cod', 'online')),
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
  order_status text NOT NULL DEFAULT 'placed' CHECK (order_status IN ('placed', 'accepted', 'packed', 'out_for_delivery', 'delivered', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Merchants can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = merchant_id);

CREATE POLICY "Merchants can update own orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (auth.uid() = merchant_id)
  WITH CHECK (auth.uid() = merchant_id);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  product_image_url text,
  quantity numeric(10, 2) NOT NULL CHECK (quantity > 0),
  unit text NOT NULL,
  price_per_unit numeric(10, 2) NOT NULL CHECK (price_per_unit >= 0),
  subtotal numeric(10, 2) NOT NULL CHECK (subtotal >= 0),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Merchants can view order items for their orders"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.merchant_id = auth.uid()
    )
  );

-- Create function to auto-generate order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
  new_number TEXT;
  counter INTEGER;
BEGIN
  SELECT COUNT(*) + 1 INTO counter FROM orders;
  new_number := 'ORD' || LPAD(counter::TEXT, 6, '0');
  RETURN new_number;
END;
$$ LANGUAGE plpgsql;

-- Create function to update product status based on stock
CREATE OR REPLACE FUNCTION update_product_status()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.stock_quantity = 0 THEN
    NEW.status := 'out_of_stock';
  ELSIF NEW.stock_quantity < 2 THEN
    NEW.status := 'low_stock';
  ELSE
    NEW.status := 'available';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-update product status
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_update_product_status'
  ) THEN
    CREATE TRIGGER trigger_update_product_status
      BEFORE INSERT OR UPDATE OF stock_quantity ON products
      FOR EACH ROW
      EXECUTE FUNCTION update_product_status();
  END IF;
END $$;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_merchants_updated_at'
  ) THEN
    CREATE TRIGGER trigger_merchants_updated_at
      BEFORE UPDATE ON merchants
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_products_updated_at'
  ) THEN
    CREATE TRIGGER trigger_products_updated_at
      BEFORE UPDATE ON products
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'trigger_orders_updated_at'
  ) THEN
    CREATE TRIGGER trigger_orders_updated_at
      BEFORE UPDATE ON orders
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_merchant_id ON products(merchant_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_orders_merchant_id ON orders(merchant_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);